"use client";

// Connects the browser to the clinic receptionist for a voice call or a text chat,
// and exposes everything the widget shows: transcript, agent state, live activity,
// booking, audio levels.

import { useCallback, useEffect, useRef, useState } from "react";
import {
  ConnectionState,
  Room,
  RoomEvent,
  Track,
  type DataPacket_Kind,
  type Participant,
  type RemoteParticipant,
  type RemoteTrack,
  type TextStreamReader,
} from "livekit-client";
import {
  parseAgentEvent,
  upsertLine,
  type BookingEvent,
  type TranscriptLine,
} from "@/lib/agentTranscript";

export type SessionMode = "voice" | "chat";
export type SessionStatus = "idle" | "connecting" | "connected" | "ended" | "error";
export type AgentState = "initializing" | "listening" | "thinking" | "speaking";
export type ConnectingStep =
  | "idle"
  | "token"
  | "connecting_room"
  | "mic_permission"
  | "waiting_agent"
  | "ready";
export type ErrorKind =
  | "mic_denied"
  | "mic_not_found"
  | "timeout"
  | "rate_limited"
  | "unavailable"
  | "generic";

export interface ActivityItem {
  id: number;
  label: string;
  ok: boolean;
  time: string;
  /** What was actually captured for this step (a name, a query, a
   * product...), shown live under the label — not just that it happened. */
  detail?: string;
}

const EVENTS_TOPIC = "clinic.events";
const TRANSCRIPTION_TOPIC = "lk.transcription";
const CHAT_TOPIC = "lk.chat";
const AGENT_JOIN_TIMEOUT_MS = 20_000;
const MAX_SESSION_MS = 11 * 60_000; // the agent ends sessions at 10 min; this is a backstop

// Salon and agri are separate agents (separate repos/LiveKit projects,
// proxied through /api/livekit-token) that publish their own live-activity
// feed over the *raw* data-channel API (`publish_data`) rather than this
// project's text-stream convention, each on its own topic:
//   - agri (namuste_agri):     topic "agent.activity", payload.type: "tool" | "snapshot" | "error"
//   - salon (headlock-salon):  topic "agent-events",    payload.type: "tool" | "state" | "agent_state"
// Neither uses "clinic.events", so this never overlaps with the clinic
// agent's own events handled below.
const RAW_ACTIVITY_TOPICS = new Set(["agent.activity", "agent-events"]);

const isAgent = (p: Participant) => p.isAgent || p.identity.startsWith("agent-");

function clock(): string {
  return new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
}

function classifyError(err: unknown, statusCode?: number): { message: string; kind: ErrorKind } {
  const name = err instanceof Error ? err.name : "";
  const msg = err instanceof Error && err.message ? err.message : "";

  if (name === "NotAllowedError" || name === "SecurityError" || /permission|denied|not allowed/i.test(msg)) {
    return {
      kind: "mic_denied",
      message: "Microphone access was blocked. Please allow microphone permissions in your browser or switch to chat.",
    };
  }
  if (name === "NotFoundError" || /not found|device not found/i.test(msg)) {
    return {
      kind: "mic_not_found",
      message: "No microphone detected on this device. You can chat with the receptionist using text instead.",
    };
  }
  if (statusCode === 429 || /too many sessions|rate limit/i.test(msg)) {
    return {
      kind: "rate_limited",
      message: "Demo call limit reached (5 calls per 10 min). Please wait a couple minutes or try text chat.",
    };
  }
  if (statusCode === 503 || /isn't configured|not configured/i.test(msg)) {
    return {
      kind: "unavailable",
      message: "The live voice assistant is currently being configured or maintained. Please try again shortly or use the demo booking below.",
    };
  }
  if (/didn't pick up|timeout|timed out/i.test(msg)) {
    return {
      kind: "timeout",
      message: "The receptionist didn't pick up within 20 seconds. The line may be busy or reconnecting. Please try again.",
    };
  }
  return {
    kind: "generic",
    message: msg || "Something went wrong while connecting. Please try again.",
  };
}

export function useClinicAgent() {
  const [mode, setMode] = useState<SessionMode>("voice");
  const [status, setStatus] = useState<SessionStatus>("idle");
  const [agentState, setAgentState] = useState<AgentState>("initializing");
  const [connectingStep, setConnectingStep] = useState<ConnectingStep>("idle");
  const [errorKind, setErrorKind] = useState<ErrorKind | null>(null);
  const [lines, setLines] = useState<TranscriptLine[]>([]);
  const [activity, setActivity] = useState<ActivityItem[]>([]);
  const [booking, setBooking] = useState<BookingEvent | null>(null);
  const [language, setLanguage] = useState("en-IN");
  // Free-form key/value snapshot captured from salon/agri's own raw-data
  // events (reference, stylist, crop, order number, ...) — each agent has a
  // different shape, so this stays generic instead of forcing their data
  // into the clinic-specific BookingEvent fields. Stays empty for clinic,
  // which keeps using `booking` exclusively.
  const [liveFields, setLiveFields] = useState<Record<string, string>>({});
  const [error, setError] = useState<string | null>(null);
  const [muted, setMuted] = useState(false);
  const [userSpeaking, setUserSpeaking] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [emergency, setEmergency] = useState(false);

  const roomRef = useRef<Room | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const audioElsRef = useRef<HTMLMediaElement[]>([]);
  const userAnalyserRef = useRef<AnalyserNode | null>(null);
  const aiAnalyserRef = useRef<AnalyserNode | null>(null);
  const timersRef = useRef<number[]>([]);
  const agentReadyRef = useRef<Promise<void> | null>(null);
  const activityIdRef = useRef(0);
  const localLineIdRef = useRef(0);

  const makeAnalyser = useCallback((mediaTrack: MediaStreamTrack) => {
    try {
      const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = audioCtxRef.current ?? new Ctx();
      audioCtxRef.current = ctx;
      if (ctx.state === "suspended") void ctx.resume();
      const source = ctx.createMediaStreamSource(new MediaStream([mediaTrack]));
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 256;
      analyser.smoothingTimeConstant = 0.6;
      source.connect(analyser); // analysis only; playback goes through the <audio> element
      return analyser;
    } catch {
      return null;
    }
  }, []);

  const cleanup = useCallback(() => {
    timersRef.current.forEach((t) => window.clearTimeout(t));
    timersRef.current = [];
    audioElsRef.current.forEach((el) => el.remove());
    audioElsRef.current = [];
    userAnalyserRef.current = null;
    aiAnalyserRef.current = null;
    if (audioCtxRef.current) {
      void audioCtxRef.current.close().catch(() => {});
      audioCtxRef.current = null;
    }
    agentReadyRef.current = null;
    setUserSpeaking(false);
  }, []);

  const stop = useCallback(async () => {
    const room = roomRef.current;
    roomRef.current = null;
    if (room) await room.disconnect();
    cleanup();
    setConnectingStep("idle");
    setStatus((s) => (s === "error" ? s : s === "idle" ? "idle" : "ended"));
  }, [cleanup]);

  const reset = useCallback(async () => {
    await stop();
    setStatus("idle");
    setConnectingStep("idle");
    setErrorKind(null);
    setLines([]);
    setActivity([]);
    setBooking(null);
    setLanguage("en-IN");
    setLiveFields({});
    setError(null);
    setElapsed(0);
    setEmergency(false);
    setAgentState("initializing");
    setMuted(false);
  }, [stop]);

  const addLocalLine = useCallback((text: string) => {
    localLineIdRef.current += 1;
    const id = `typed-${localLineIdRef.current}`;
    setLines((ls) => upsertLine(ls, { id, speaker: "user", text, final: true, at: Date.now() }));
  }, []);

  const start = useCallback(
    async (nextMode: SessionMode, industry: string = "clinic", visitorInfo?: Record<string, string>) => {
      if (roomRef.current) await stop();
      setMode(nextMode);
      setStatus("connecting");
      setConnectingStep("token");
      setError(null);
      setErrorKind(null);
      setLines([]);
      setActivity([]);
      setBooking(null);
      setEmergency(false);
      setLanguage("en-IN");
      setLiveFields({});
      setAgentState("initializing");
      setElapsed(0);
      setMuted(false);

      try {
        const res = await fetch("/api/livekit-token", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ mode: nextMode, industry, visitorInfo }),
        });
        const data = await res.json().catch(() => ({}));
        if (!res.ok || !data.token) {
          const err = new Error(data.error || "The assistant is unavailable right now. Please try again shortly.");
          (err as { status?: number }).status = res.status;
          throw err;
        }

        setConnectingStep("connecting_room");
        const room = new Room({
          adaptiveStream: false,
          dynacast: false,
          audioCaptureDefaults: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
        });
        roomRef.current = room;

        let resolveAgent: () => void = () => {};
        agentReadyRef.current = new Promise<void>((r) => (resolveAgent = r));

        room.registerTextStreamHandler(TRANSCRIPTION_TOPIC, async (reader: TextStreamReader, from) => {
          const attrs = reader.info.attributes || {};
          const id = attrs["lk.segment_id"] || reader.info.id;
          const speaker = from.identity === room.localParticipant.identity ? "user" : "ai";
          const at = Date.now();
          let text = "";
          try {
            for await (const chunk of reader) {
              text += chunk;
              setLines((ls) => upsertLine(ls, { id, speaker, text, final: false, at }));
            }
          } catch {
            // stream cut off (e.g. interruption); keep what arrived
          }
          if (speaker === "ai") resolveAgent();
          setLines((ls) =>
            upsertLine(ls, { id, speaker, text, final: attrs["lk.transcription_final"] !== "false", at }),
          );
        });

        room.registerTextStreamHandler(EVENTS_TOPIC, async (reader: TextStreamReader) => {
          const ev = parseAgentEvent(await reader.readAll());
          if (!ev) return;
          if (ev.type === "tool") {
            activityIdRef.current += 1;
            const item = { id: activityIdRef.current, label: ev.label, ok: ev.ok, time: clock(), detail: ev.detail };
            setActivity((a) => [...a, item].slice(-20));
            if (ev.name === "report_emergency") setEmergency(true);
          } else if (ev.type === "booking") {
            setBooking(ev);
          } else if (ev.type === "language") {
            setLanguage(ev.code);
          }
        });

        // Salon/agri publish their own live-activity feed over the raw data
        // channel instead of a text stream — see RAW_ACTIVITY_TOPICS above.
        room.on(
          RoomEvent.DataReceived,
          (payload: Uint8Array, _participant?: RemoteParticipant, _kind?: DataPacket_Kind, topic?: string) => {
            if (!topic || !RAW_ACTIVITY_TOPICS.has(topic)) return;
            let data: Record<string, unknown>;
            try {
              data = JSON.parse(new TextDecoder().decode(payload));
            } catch {
              return;
            }
            if (!data || typeof data !== "object") return;

            if (data.type === "tool") {
              const label =
                (typeof data.label === "string" && data.label) ||
                (typeof data.name === "string" && data.name) ||
                (typeof data.tool === "string" && data.tool) ||
                "Action";
              const ok = !(data.ok === false || data.status === "failed" || data.status === "error");
              const detail = typeof data.detail === "string" && data.detail ? data.detail : undefined;
              activityIdRef.current += 1;
              const item = { id: activityIdRef.current, label, ok, time: clock(), detail };
              setActivity((a) => [...a, item].slice(-20));
            }

            const snapshot =
              (data.type === "snapshot" || data.type === "tool") && data.snapshot && typeof data.snapshot === "object"
                ? (data.snapshot as Record<string, unknown>)
                : data.type === "state" && data.state && typeof data.state === "object"
                  ? (data.state as Record<string, unknown>)
                  : null;
            if (snapshot) {
              setLiveFields((prev) => {
                const next = { ...prev };
                for (const [key, value] of Object.entries(snapshot)) {
                  if ((typeof value === "string" || typeof value === "number") && value !== "") {
                    next[key] = String(value);
                  }
                }
                return next;
              });
            }
          },
        );

        room
          .on(RoomEvent.TrackSubscribed, (track: RemoteTrack, _pub, participant: RemoteParticipant) => {
            if (track.kind !== Track.Kind.Audio || !isAgent(participant)) return;
            const el = track.attach();
            el.style.display = "none";
            document.body.appendChild(el);
            audioElsRef.current.push(el);
            aiAnalyserRef.current = makeAnalyser(track.mediaStreamTrack);
          })
          .on(RoomEvent.TrackUnsubscribed, (track: RemoteTrack) => {
            track.detach().forEach((el) => {
              el.remove();
              audioElsRef.current = audioElsRef.current.filter((x) => x !== el);
            });
          })
          .on(RoomEvent.ParticipantAttributesChanged, (_changed, participant: Participant) => {
            const state = participant.attributes["lk.agent.state"];
            if (isAgent(participant) && state) setAgentState(state as AgentState);
          })
          .on(RoomEvent.ParticipantConnected, (participant: RemoteParticipant) => {
            if (!isAgent(participant)) return;
            const state = participant.attributes["lk.agent.state"];
            if (state) setAgentState(state as AgentState);
          })
          .on(RoomEvent.ParticipantDisconnected, (participant: RemoteParticipant) => {
            if (isAgent(participant) && roomRef.current === room) void stop();
          })
          .on(RoomEvent.ActiveSpeakersChanged, (speakers: Participant[]) => {
            setUserSpeaking(speakers.some((s) => s.isLocal));
          })
          .on(RoomEvent.Disconnected, () => {
            if (roomRef.current === room) {
              roomRef.current = null;
              cleanup();
              setConnectingStep("idle");
              setStatus((s) => (s === "error" ? s : "ended"));
            }
          });

        await room.connect(data.serverUrl, data.token);

        if (nextMode === "voice") {
          setConnectingStep("mic_permission");
          await room.localParticipant.setMicrophoneEnabled(true);
          const mic = room.localParticipant.getTrackPublication(Track.Source.Microphone)?.track;
          if (mic?.mediaStreamTrack) userAnalyserRef.current = makeAnalyser(mic.mediaStreamTrack);
          await room.startAudio();
        }

        setConnectingStep("waiting_agent");
        const agentAlreadyHere = Array.from(room.remoteParticipants.values()).some(isAgent);
        const agentJoined = agentAlreadyHere
          ? Promise.resolve(true)
          : new Promise<boolean>((resolve) => {
              const onJoin = (p: RemoteParticipant) => {
                if (isAgent(p)) {
                  room.off(RoomEvent.ParticipantConnected, onJoin);
                  resolve(true);
                }
              };
              room.on(RoomEvent.ParticipantConnected, onJoin);
              timersRef.current.push(window.setTimeout(() => resolve(false), AGENT_JOIN_TIMEOUT_MS));
            });
        if (!(await agentJoined)) {
          throw new Error("The receptionist didn't pick up. Please try again in a minute.");
        }
        if (roomRef.current !== room) return; // stopped meanwhile

        setConnectingStep("ready");
        setStatus("connected");
        const startedAt = Date.now();
        const tick = () => {
          if (roomRef.current !== room) return;
          const secs = Math.floor((Date.now() - startedAt) / 1000);
          setElapsed(secs);
          if (Date.now() - startedAt > MAX_SESSION_MS) {
            void stop();
            return;
          }
          timersRef.current.push(window.setTimeout(tick, 1000));
        };
        tick();
      } catch (err: unknown) {
        const room = roomRef.current;
        roomRef.current = null;
        if (room) await room.disconnect();
        cleanup();
        const statusCode =
          typeof err === "object" && err !== null && "status" in err
            ? (err as { status?: number }).status
            : undefined;
        const classified = classifyError(err, statusCode);
        setError(classified.message);
        setErrorKind(classified.kind);
        setConnectingStep("idle");
        setStatus("error");
      }
    },
    [cleanup, makeAnalyser, stop],
  );

  /** Send a typed message. In chat mode the first message starts the session. */
  const sendText = useCallback(
    async (raw: string, industry: string = "clinic", visitorInfo?: Record<string, string>) => {
      const text = raw.trim().slice(0, 500);
      if (!text) return;
      if (!roomRef.current) {
        await start("chat", industry, visitorInfo);
      }
      const room = roomRef.current;
      if (!room || room.state !== ConnectionState.Connected) return;
      // Let the greeting arrive first so the conversation reads in order.
      if (agentReadyRef.current) {
        await Promise.race([agentReadyRef.current, new Promise((r) => setTimeout(r, 6000))]);
      }
      addLocalLine(text);
      try {
        await room.localParticipant.sendText(text, { topic: CHAT_TOPIC });
      } catch {
        setError("Your message couldn't be sent. Please try again.");
      }
    },
    [addLocalLine, start],
  );

  const toggleMute = useCallback(async () => {
    const room = roomRef.current;
    if (!room) return;
    const next = !muted;
    await room.localParticipant.setMicrophoneEnabled(!next);
    setMuted(next);
  }, [muted]);

  useEffect(() => {
    return () => {
      const room = roomRef.current;
      roomRef.current = null;
      if (room) void room.disconnect();
      cleanup();
    };
  }, [cleanup]);

  return {
    mode,
    status,
    agentState,
    connectingStep,
    errorKind,
    lines,
    activity,
    booking,
    language,
    liveFields,
    error,
    muted,
    userSpeaking,
    elapsed,
    emergency,
    userAnalyserRef,
    aiAnalyserRef,
    start,
    stop,
    reset,
    sendText,
    toggleMute,
    setMode,
  };
}

import { NextResponse } from "next/server";
import { createSessionPass, isAllowedOrigin, parseMode, readLiveKitEnv } from "@/lib/livekitSession";

// Hands a website visitor a short-lived pass to talk to the receptionist
// across Clinic, Salon, or Agri assistants (voice call or text chat).
export async function POST(req: Request) {
  const host = req.headers.get("x-forwarded-host") || req.headers.get("host");
  if (!isAllowedOrigin(req.headers.get("origin"), host)) {
    return NextResponse.json({ error: "Not allowed." }, { status: 403 });
  }

  let body: { mode?: unknown; industry?: unknown; visitorInfo?: unknown } = {};
  try {
    body = (await req.json()) || {};
  } catch {
    // fall through to validation
  }

  const mode = parseMode(body);
  if (!mode) {
    return NextResponse.json({ error: "Choose voice or chat." }, { status: 400 });
  }

  const industry = typeof body.industry === "string" ? body.industry.toLowerCase() : "clinic";

  // Only forward known, short, string fields from the pre-call form into the
  // agent's room metadata — never trust the shape of client-supplied JSON.
  const VISITOR_FIELDS = ["visitorName", "clinicName", "phone", "specialty"] as const;
  let visitorInfo: Record<string, string> | undefined;
  if (body.visitorInfo && typeof body.visitorInfo === "object") {
    const raw = body.visitorInfo as Record<string, unknown>;
    const cleaned: Record<string, string> = {};
    for (const key of VISITOR_FIELDS) {
      const value = raw[key];
      if (typeof value === "string" && value.trim()) {
        cleaned[key] = value.trim().slice(0, 120);
      }
    }
    if (Object.keys(cleaned).length > 0) visitorInfo = cleaned;
  }

  // 1. Salon Assistant (Headlocks Luxury Salon - Riya)
  if (industry === "salon") {
    try {
      const salonRes = await fetch("https://headlock-salon-delta.vercel.app/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, roomName: `salon-${Date.now()}` }),
      });
      const data = await salonRes.json();
      const token = data.token || data.participantToken;
      if (!salonRes.ok || !token || !data.serverUrl) {
        throw new Error(data.error || "Salon service did not return a valid session token");
      }
      return NextResponse.json(
        { serverUrl: data.serverUrl, token, mode, roomName: data.roomName },
        { headers: { "Cache-Control": "no-store" } },
      );
    } catch (err) {
      console.error("[session-token] salon connection error", err);
      return NextResponse.json(
        { error: "Could not connect to Headlocks Salon assistant. Please try again shortly." },
        { status: 502 },
      );
    }
  }

  // 2. Agri Assistant (Kisan Sathi Agri Inputs - Priya)
  if (industry === "agri") {
    try {
      const agriRes = await fetch("https://namuste-agri-glide.vercel.app/api/token", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ mode, roomName: `agri-${Date.now()}` }),
      });
      const data = await agriRes.json();
      const token = data.token || data.participantToken;
      if (!agriRes.ok || !token || !data.serverUrl) {
        throw new Error(data.error || "Agri service did not return a valid session token");
      }
      return NextResponse.json(
        { serverUrl: data.serverUrl, token, mode, roomName: data.roomName },
        { headers: { "Cache-Control": "no-store" } },
      );
    } catch (err) {
      console.error("[session-token] agri connection error", err);
      return NextResponse.json(
        { error: "Could not connect to Kisan Sathi Agri assistant. Please try again shortly." },
        { status: 502 },
      );
    }
  }

  // 3. Clinic Assistant (Sunrise Multi-Specialty Clinic - Ritu)
  const env = readLiveKitEnv();
  if (!env) {
    return NextResponse.json(
      { error: "The live assistant isn't configured on this site yet." },
      { status: 503 },
    );
  }

  try {
    const pass = await createSessionPass(env, mode, visitorInfo);
    return NextResponse.json(pass, { headers: { "Cache-Control": "no-store" } });
  } catch (err) {
    console.error("[session-token] could not create session", err);
    return NextResponse.json({ error: "Could not start the session. Please try again." }, { status: 500 });
  }
}

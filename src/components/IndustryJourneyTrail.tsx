"use client";

import { useEffect, useState } from "react";
import { CheckCircle2 } from "lucide-react";
import type { JourneyFlowNode } from "./IndustryJourney";

function wait(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export default function IndustryJourneyTrail({ flow }: { flow: JourneyFlowNode[] }) {
  const [step, setStep] = useState(0);
  const [alertNode, responseNode, outcomeNode] = flow;

  useEffect(() => {
    let cancelled = false;

    async function run() {
      while (!cancelled) {
        setStep(0);
        await wait(500);
        if (cancelled) return;
        setStep(1); // dealer/caller line appears
        await wait(1400);
        if (cancelled) return;
        setStep(2); // Namusté "typing"
        await wait(1100);
        if (cancelled) return;
        setStep(3); // Namusté reply appears
        await wait(1500);
        if (cancelled) return;
        setStep(4); // outcome confirmed
        await wait(2800);
      }
    }

    run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="ijt-frame">
      <div className="ijt-frame-head">
        <span className="ijt-live-dot" />
        LIVE CALL
      </div>

      <div className="ijt-body">
        <div className={`ijt-node is-alert ${step >= 1 ? "is-on" : ""}`}>
          <span className="ijt-node-icon is-alert">{alertNode.icon}</span>
          <div>
            <div className="ijt-node-label is-alert">{alertNode.label}</div>
            <div className="ijt-node-text">{alertNode.text}</div>
          </div>
        </div>

        <div className={`ijt-connector ${step >= 2 ? "is-drawn" : ""}`} />

        <div className={`ijt-node is-response ${step >= 2 ? "is-on" : ""}`}>
          <span className="ijt-node-icon is-response">{responseNode.icon}</span>
          {step < 3 ? (
            <span className="ijt-typing-dots" aria-label="Namusté is responding">
              <span />
              <span />
              <span />
            </span>
          ) : (
            <div>
              <div className="ijt-node-label is-response">{responseNode.label}</div>
              <div className="ijt-node-text">{responseNode.text}</div>
            </div>
          )}
        </div>

        <div className={`ijt-connector ${step >= 4 ? "is-drawn" : ""}`} />

        <div className={`ijt-node is-outcome ${step >= 4 ? "is-on" : ""}`}>
          <span className="ijt-outcome-ring" />
          <CheckCircle2 size={18} style={{ color: "var(--green)" }} />
          <span className="ijt-outcome-text">{outcomeNode.text}</span>
        </div>
      </div>

      <style>{`
        .ijt-frame {
          max-width: 420px;
          width: 100%;
          margin: 0 auto;
          border-radius: 20px;
          background: var(--surface);
          border: 1px solid var(--border);
          box-shadow: var(--shadow-subtle);
          overflow: hidden;
        }
        .ijt-frame-head {
          display: flex;
          align-items: center;
          gap: 8px;
          padding: 13px 18px;
          border-bottom: 1px solid var(--border);
          font-family: 'SF Mono', 'Menlo', monospace;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 0.08em;
          color: var(--text-muted);
        }
        .ijt-live-dot {
          width: 7px;
          height: 7px;
          border-radius: 50%;
          background: var(--green);
          box-shadow: 0 0 8px var(--green);
          animation: ijtPulse 1.6s infinite ease-in-out;
        }
        @keyframes ijtPulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50% { opacity: 0.55; transform: scale(0.85); }
        }

        .ijt-body { padding: 22px 20px 26px; display: flex; flex-direction: column; gap: 0; min-height: 236px; }

        .ijt-node {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 16px 18px;
          border-radius: 14px;
          background: var(--surface);
          border: 1px solid var(--border);
          box-shadow: 0 12px 28px -20px rgba(11, 15, 13, 0.3);
          opacity: 0;
          transform: translateY(6px);
          transition: opacity 0.45s cubic-bezier(0.16, 1, 0.3, 1), transform 0.45s cubic-bezier(0.16, 1, 0.3, 1), background 0.3s ease, border-color 0.3s ease;
        }
        .ijt-node.is-alert { transform: translateX(-14px); }
        .ijt-node.is-response { transform: translateX(14px); }
        .ijt-node.is-on { opacity: 1; transform: translateX(0) translateY(0); }

        .ijt-node.is-alert.is-on { background: var(--coral-bg); border-color: var(--border-coral); }
        .ijt-node.is-response.is-on { background: var(--green-glow); border-color: var(--border-green); }
        .ijt-node.is-outcome {
          justify-content: center;
          gap: 10px;
          position: relative;
          overflow: hidden;
          transform: translateY(6px) scale(0.92);
        }
        .ijt-node.is-outcome.is-on {
          background: var(--green-glow);
          border-color: var(--border-green);
          box-shadow: 0 12px 28px -16px var(--green-glow-strong);
          transform: translateY(0) scale(1);
        }

        .ijt-node-icon {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          flex-shrink: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.3s ease, color 0.3s ease;
        }
        .ijt-node.is-alert .ijt-node-icon { background: var(--coral-bg); color: var(--coral); }
        .ijt-node.is-response .ijt-node-icon { background: var(--green-glow); color: var(--green); }
        .ijt-node.is-on .ijt-node-icon { animation: ijtIconPulse 2.2s ease-in-out infinite; }

        @keyframes ijtIconPulse {
          0%, 100% { transform: scale(1); }
          50% { transform: scale(1.08); }
        }

        .ijt-node-label { font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 0.04em; }
        .ijt-node.is-alert .ijt-node-label { color: var(--coral); }
        .ijt-node.is-response .ijt-node-label { color: var(--green); }
        .ijt-node-text { font-size: 13.5px; color: var(--text-ivory); line-height: 1.4; margin-top: 1px; }

        .ijt-typing-dots { display: inline-flex; gap: 5px; }
        .ijt-typing-dots span {
          width: 6px;
          height: 6px;
          border-radius: 50%;
          background: var(--green);
          animation: ijtDotBounce 1s infinite ease-in-out;
        }
        .ijt-typing-dots span:nth-child(2) { animation-delay: 0.15s; }
        .ijt-typing-dots span:nth-child(3) { animation-delay: 0.3s; }
        @keyframes ijtDotBounce {
          0%, 60%, 100% { transform: translateY(0); opacity: 0.5; }
          30% { transform: translateY(-5px); opacity: 1; }
        }

        .ijt-outcome-text { font-size: 14px; font-weight: 700; color: var(--green); position: relative; z-index: 1; }
        .ijt-outcome-ring {
          position: absolute;
          top: 50%;
          left: 50%;
          width: 40px;
          height: 40px;
          margin: -20px 0 0 -20px;
          border-radius: 50%;
          border: 2px solid var(--green);
          opacity: 0;
        }
        .ijt-node.is-outcome.is-on .ijt-outcome-ring {
          animation: ijtRingPulse 1.4s ease-out infinite;
        }
        @keyframes ijtRingPulse {
          0% { transform: scale(0.6); opacity: 0.6; }
          100% { transform: scale(2.2); opacity: 0; }
        }

        .ijt-connector {
          width: 2px;
          height: 22px;
          margin: 0 auto;
          background: var(--border2);
          transform: scaleY(0);
          transform-origin: top;
          transition: transform 0.4s ease, background 0.4s ease;
        }
        .ijt-connector.is-drawn { transform: scaleY(1); background: var(--border-green); }
      `}</style>
    </div>
  );
}

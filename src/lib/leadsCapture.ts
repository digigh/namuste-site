// Durable second stream for lead data: every lead-capturing form also writes here,
// into namuste-cms's "Leads Captured" collection, so nothing is lost if the
// Digicides webhook is ever down, slow, or goes unmonitored. Fire-and-forget by
// design — a slow/failed write here must never block or break the user-facing form.
type LeadSource = "trial_popup" | "contact_form" | "clinicos_landing";

type LeadRecord = {
  source: LeadSource;
  fullName: string;
  email?: string;
  phone?: string;
  company?: string;
  industry?: string;
  status?: string;
  message?: string;
  pageUrl?: string;
  userAgent?: string;
  ip?: string;
  raw: Record<string, unknown>;
};

export function captureLead(record: LeadRecord) {
  const cmsUrl = process.env.CMS_URL?.trim().replace(/\/$/, "");
  const secret = process.env.LEADS_API_SECRET;
  if (!cmsUrl || !secret) return;

  // Never awaited by callers — this must not add latency or failure risk to the
  // primary webhook flow.
  void fetch(`${cmsUrl}/api/leads_captured`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-leads-secret": secret,
    },
    body: JSON.stringify(record),
    keepalive: true,
  }).catch((err) => {
    console.warn("[leadsCapture] could not reach CMS:", err?.message || err);
  });
}

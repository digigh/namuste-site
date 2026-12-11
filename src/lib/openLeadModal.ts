/**
 * Fires the global custom event that opens the LeadTrialModal popup.
 * Import and call this from any CTA button instead of navigating to dos.namuste.com.
 *
 * Usage:
 *   import { openLeadModal } from "@/lib/openLeadModal";
 *   <button onClick={openLeadModal}>Claim Free Trial</button>
 *
 * Pass an industry label (must match one of LeadTrialModal's INDUSTRIES
 * entries) to pre-select it in the form — e.g. from a curated picker card.
 */
export function openLeadModal(e?: React.MouseEvent | Event, industry?: string) {
  if (e) {
    e.preventDefault();
    e.stopPropagation();
  }
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("open-lead-modal", { detail: industry ? { industry } : undefined }));
  }
}

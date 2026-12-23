import { NextRequest, NextResponse } from "next/server";
import { captureLead } from "@/lib/leadsCapture";

const WEBHOOK_URL = "https://aiautomation.digicides.com/webhook/namuste-form";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    const payload = {
      ...body,
      ip: req.headers.get("x-forwarded-for") || req.headers.get("x-real-ip") || "unknown",
      userAgent: req.headers.get("user-agent") || "unknown",
      receivedAt: new Date().toISOString(),
    };

    captureLead({
      source: "contact_form",
      fullName: body?.name || "",
      email: body?.email,
      phone: body?.mobile,
      company: body?.company,
      industry: body?.industry,
      status: "submitted",
      message: body?.challenge,
      userAgent: payload.userAgent,
      ip: payload.ip,
      raw: payload,
    });

    try {
      const response = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const responseText = await response.text().catch(() => "");

      return NextResponse.json({
        success: true,
        status: response.status,
        forwardedTo: WEBHOOK_URL,
        upstreamResponse: responseText,
      });
    } catch (fetchError: any) {
      console.warn("[contact-lead] Webhook fetch warning:", fetchError?.message || fetchError);
      // Still 200 so the form shows success — the lead is already captured above.
      return NextResponse.json({
        success: true,
        warning: "Webhook forwarded with error",
        error: fetchError?.message || "Failed to reach webhook",
      });
    }
  } catch (error: any) {
    console.error("[contact-lead] Handler error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Invalid payload" },
      { status: 400 }
    );
  }
}

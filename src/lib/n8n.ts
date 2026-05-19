import type { LeadApiPayload } from "./schema";

export async function sendLeadToN8N(lead: LeadApiPayload): Promise<void> {
  const webhookUrl = process.env.N8N_WEBHOOK_URL;

  if (!webhookUrl) {
    console.warn("[N8N] N8N_WEBHOOK_URL not configured — skipping");
    return;
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 8000);

  try {
    const res = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(lead),
      signal: controller.signal,
    });

    if (!res.ok) {
      const text = await res.text();
      console.error(`[N8N] HTTP ${res.status}: ${text}`);
    }
  } catch (err) {
    // Never block lead response due to N8N failures — just log
    console.error("[N8N] Failed to send webhook:", err);
  } finally {
    clearTimeout(timeout);
  }
}

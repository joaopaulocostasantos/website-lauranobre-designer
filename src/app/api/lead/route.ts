import { NextRequest, NextResponse } from "next/server";
import { v4 as uuidv4 } from "uuid";
import { leadApiSchema } from "@/lib/schema";
import { sendLeadToN8N } from "@/lib/n8n";
import { sendCapiEvent } from "@/lib/meta-capi";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://lauranobre.design";

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = leadApiSchema.safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: "Validation failed", issues: parsed.error.flatten() },
      { status: 422 }
    );
  }

  const lead = parsed.data;
  const eventId = uuidv4();

  // N8N webhook — handles ClickUp creation inside the N8N flow
  const n8nPromise = sendLeadToN8N({ ...lead, event_id: eventId } as typeof lead & { event_id: string }).catch(
    (err) => console.error("[API/lead] N8N error:", err)
  );

  // Meta CAPI — server-side event
  const capiPayload = {
    eventName: "Lead",
    eventId,
    eventSourceUrl: `${SITE_URL}/contato`,
    userData: {
      email: lead.email,
      phone: lead.phone,
      firstName: lead.name,
      clientIpAddress:
        request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
        request.headers.get("x-real-ip") ??
        undefined,
      clientUserAgent: request.headers.get("user-agent") ?? undefined,
    },
    customData: {
      service: lead.service,
      utm: lead.source_utm,
    },
    testEventCode: process.env.META_TEST_EVENT_CODE,
  };

  const capiPromise = sendCapiEvent(capiPayload).catch((err) =>
    console.error("[API/lead] CAPI error:", err)
  );

  await Promise.allSettled([n8nPromise, capiPromise]);

  return NextResponse.json({ ok: true, eventId }, { status: 201 });
}

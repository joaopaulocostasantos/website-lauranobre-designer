import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendCapiEvent } from "@/lib/meta-capi";

const schema = z.object({
  eventName: z.string(),
  eventId: z.string(),
  eventSourceUrl: z.string().url(),
  email: z.string().email().optional(),
  phone: z.string().optional(),
  firstName: z.string().optional(),
  customData: z.record(z.string(), z.unknown()).optional(),
});

export async function POST(request: NextRequest) {
  let body: unknown;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Validation failed" }, { status: 422 });
  }

  const { eventName, eventId, eventSourceUrl, email, phone, firstName, customData } =
    parsed.data;

  try {
    await sendCapiEvent({
      eventName,
      eventId,
      eventSourceUrl,
      userData: {
        email,
        phone,
        firstName,
        clientIpAddress:
          request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
          undefined,
        clientUserAgent: request.headers.get("user-agent") ?? undefined,
      },
      customData,
      testEventCode: process.env.META_TEST_EVENT_CODE,
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[API/meta-event]", err);
    return NextResponse.json(
      { error: "CAPI failed" },
      { status: 500 }
    );
  }
}

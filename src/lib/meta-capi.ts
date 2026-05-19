import crypto from "crypto";

interface CapiUserData {
  email?: string;
  phone?: string;
  firstName?: string;
  clientIpAddress?: string;
  clientUserAgent?: string;
  fbp?: string;
  fbc?: string;
}

interface CapiEventPayload {
  eventName: string;
  eventId: string;
  eventSourceUrl: string;
  userData: CapiUserData;
  customData?: Record<string, unknown>;
  testEventCode?: string;
}

function hashSha256(value: string): string {
  return crypto.createHash("sha256").update(value.trim().toLowerCase()).digest("hex");
}

function normalizePhone(phone: string): string {
  return phone.replace(/\D/g, "");
}

export async function sendCapiEvent(payload: CapiEventPayload): Promise<void> {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const accessToken = process.env.META_CAPI_ACCESS_TOKEN;

  if (!pixelId || !accessToken) {
    console.warn("[CAPI] Missing META_PIXEL_ID or META_CAPI_ACCESS_TOKEN — skipping");
    return;
  }

  const { eventName, eventId, eventSourceUrl, userData, customData, testEventCode } =
    payload;

  const user: Record<string, string | undefined> = {};
  if (userData.email) user.em = hashSha256(userData.email);
  if (userData.phone) user.ph = hashSha256(normalizePhone(userData.phone));
  if (userData.firstName) user.fn = hashSha256(userData.firstName.split(" ")[0]);
  if (userData.clientIpAddress) user.client_ip_address = userData.clientIpAddress;
  if (userData.clientUserAgent) user.client_user_agent = userData.clientUserAgent;
  if (userData.fbp) user.fbp = userData.fbp;
  if (userData.fbc) user.fbc = userData.fbc;

  const body: Record<string, unknown> = {
    data: [
      {
        event_name: eventName,
        event_time: Math.floor(Date.now() / 1000),
        event_id: eventId,
        event_source_url: eventSourceUrl,
        action_source: "website",
        user_data: user,
        custom_data: customData,
      },
    ],
  };

  if (testEventCode) {
    body.test_event_code = testEventCode;
  }

  const url = `https://graph.facebook.com/v19.0/${pixelId}/events?access_token=${accessToken}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });

  if (!res.ok) {
    const text = await res.text();
    throw new Error(`[CAPI] HTTP ${res.status}: ${text}`);
  }
}

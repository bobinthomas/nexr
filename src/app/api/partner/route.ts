import { ENQUIRY_TYPES } from "@/content/site";
import { normalisePartner, validatePartner, type PartnerPayload } from "@/lib/partner-validation";

export const runtime = "edge";

/**
 * POST /api/partner
 *
 * Validates a Partner With Us enquiry, checks Cloudflare Turnstile when
 * TURNSTILE_SECRET_KEY is set, then emails it through Resend when both
 * RESEND_API_KEY and PARTNER_TO are set. Without them, development logs the
 * enquiry and production answers 503, so nobody is told an enquiry was sent
 * when it was not.
 *
 * Env: RESEND_API_KEY, PARTNER_TO, PARTNER_FROM (default "NEXR Website <onboarding@resend.dev>"), TURNSTILE_SECRET_KEY.
 * Responses: { ok: true } | { ok: false, error, fields? }
 */

const json = (body: unknown, status = 200) => Response.json(body, { status });
const SEND_ERROR = "We could not send your enquiry. Please try again in a few minutes.";
const NOT_CONFIGURED = "Enquiries cannot be sent from this preview yet: email sending is not set up.";

async function verifyTurnstile(token: string | undefined, ip: string | null): Promise<boolean> {
  const secret = process.env.TURNSTILE_SECRET_KEY;
  if (!secret) return true;
  if (!token) return false;
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  if (ip) form.append("remoteip", ip);
  try {
    const res = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", { method: "POST", body: form });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.error("[partner] Turnstile verification error:", err);
    return false;
  }
}

function formatEnquiry(p: PartnerPayload) {
  const typeLabel = ENQUIRY_TYPES.find((t) => t.value === p.enquiryType)?.label ?? p.enquiryType;
  const text = [
    `Enquiry type: ${typeLabel}`,
    `Name: ${p.fullName}`,
    `Organisation: ${p.organisation}`,
    `Role: ${p.role || "-"}`,
    `Email: ${p.email}`,
    `Phone: ${p.phone || "-"}`,
    "",
    p.message,
  ].join("\n");
  return { typeLabel, text };
}

export async function POST(request: Request) {
  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return json({ ok: false, error: "Invalid request body." }, 400);
  }

  const payload = normalisePartner(raw);
  if (payload.website) return json({ ok: true }); // honeypot: bots learn nothing

  const fields = validatePartner(payload);
  if (Object.keys(fields).length) return json({ ok: false, error: "Please check the highlighted fields.", fields }, 422);

  if (!(await verifyTurnstile(payload.turnstileToken, request.headers.get("cf-connecting-ip")))) {
    return json({ ok: false, error: "We could not verify you are human. Please try again." }, 403);
  }

  const { typeLabel, text } = formatEnquiry(payload);
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.PARTNER_TO;
  if (!apiKey || !to) {
    if (process.env.NODE_ENV === "production") {
      return json({ ok: false, error: NOT_CONFIGURED }, 503);
    }
    console.log("[partner] enquiry received (email sending not configured)\n" + text);
    return json({ ok: true });
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.PARTNER_FROM || "NEXR Website <onboarding@resend.dev>",
        to,
        reply_to: payload.email,
        subject: `Partner enquiry: ${typeLabel} (${payload.fullName})`,
        text,
      }),
    });
    if (!res.ok) {
      console.error("[partner] Resend error", res.status, await res.text());
      console.log("[partner] undelivered enquiry\n" + text);
      return json({ ok: false, error: SEND_ERROR }, 502);
    }
  } catch (err) {
    console.error("[partner] Resend request failed:", err);
    console.log("[partner] undelivered enquiry\n" + text);
    return json({ ok: false, error: SEND_ERROR }, 502);
  }

  return json({ ok: true });
}

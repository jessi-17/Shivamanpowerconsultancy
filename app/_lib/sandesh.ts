/**
 * Sandesh Chat — the WhatsApp tool from Enjay (the makers of Sangam CRM),
 * built on 11za. Sends Meta-approved WhatsApp template messages.
 * API reference (11za): https://documenter.getpostman.com/view/18616888/2s93m1ZPvX
 *
 * Settings (.env.local locally; Vercel → Settings → Environment Variables in production):
 *   SANDESH_API_URL           https://api.sandeshchat.com/apis
 *   SANDESH_AUTH_TOKEN        Sandesh Chat → settings (secret; the same token Sangam's
 *                             WhatsApp Integration uses)
 *   SANDESH_ORIGIN_WEBSITE    the website registered in Sandesh Chat
 *   SANDESH_TEMPLATE_WELCOME  name of the approved "enquiry received" template.
 *                             Leave it unset to switch the welcome message off.
 *   SANDESH_TEMPLATE_LANGUAGE optional, defaults to "en"
 */

export interface SandeshTemplateInput {
  phone: string;
  templateName: string;
  /** Saved as the contact's name in Sandesh Chat. */
  name?: string | null;
  /** Body variables in order: {{1}}, {{2}}, … */
  data?: string[];
  /** Values for URL buttons whose link has a {{1}} in it, in button order. */
  buttonValue?: string[];
  language?: string;
}

export interface SandeshSendResult {
  ok: boolean;
  /** Not attempted: switched off, settings missing, or no usable phone number. */
  skipped?: boolean;
  status?: number;
  message?: string;
  error?: string;
}

/**
 * WhatsApp wants the number with its country code and digits only.
 * Bare 10-digit numbers (and 0-prefixed ones) are taken as Indian.
 */
export function toWhatsAppNumber(phone?: string | null): string | null {
  if (!phone) return null;
  let digits = phone.replace(/\D/g, "");
  if (phone.trim().startsWith("00")) digits = digits.replace(/^00/, "");
  else if (/^0\d{10}$/.test(digits)) digits = digits.slice(1);
  if (/^\d{10}$/.test(digits)) digits = "91" + digits;
  return digits.length >= 11 && digits.length <= 15 ? digits : null;
}

export async function sendSandeshTemplate(input: SandeshTemplateInput): Promise<SandeshSendResult> {
  const baseUrl = process.env.SANDESH_API_URL;
  const authToken = process.env.SANDESH_AUTH_TOKEN;
  const originWebsite = process.env.SANDESH_ORIGIN_WEBSITE;
  if (!baseUrl || !authToken || !originWebsite) {
    const missing = [
      !baseUrl && "SANDESH_API_URL",
      !authToken && "SANDESH_AUTH_TOKEN",
      !originWebsite && "SANDESH_ORIGIN_WEBSITE",
    ].filter(Boolean);
    return { ok: false, skipped: true, error: `Sandesh Chat settings missing: ${missing.join(", ")}` };
  }

  const sendto = toWhatsAppNumber(input.phone);
  if (!sendto) return { ok: false, skipped: true, error: `Not a usable WhatsApp number: "${input.phone}"` };

  try {
    const res = await fetch(`${baseUrl.replace(/\/$/, "")}/template/sendTemplate`, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        sendto,
        authToken,
        originWebsite,
        templateName: input.templateName,
        language: input.language || process.env.SANDESH_TEMPLATE_LANGUAGE || "en",
        name: input.name?.trim() || undefined,
        data: input.data ?? [],
        ...(input.buttonValue?.length ? { buttonValue: input.buttonValue } : {}),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    const text = await res.text();
    let json: { Message?: unknown; IsSuccess?: boolean; Status?: number } | undefined;
    try {
      json = JSON.parse(text);
    } catch {
      json = undefined;
    }
    const message = typeof json?.Message === "string" ? json.Message : JSON.stringify(json?.Message ?? text.slice(0, 300));
    // 11za answers with HTTP 200 + { IsSuccess, Status, Message } — trust the body, not just the HTTP code.
    const ok = res.ok && json?.IsSuccess !== false && (json?.Status ?? 200) < 400;
    return ok
      ? { ok, status: json?.Status ?? res.status, message }
      : { ok, status: json?.Status ?? res.status, message, error: message || `HTTP ${res.status}` };
  } catch (err) {
    return { ok: false, error: (err as Error).name === "TimeoutError" ? "Sandesh Chat didn't answer within 10 s" : String(err) };
  }
}

/**
 * The "we got your enquiry" WhatsApp after a website form. The template must
 * have exactly two body variables: {{1}} = first name, {{2}} = what they're
 * interested in (e.g. "Gulf" or "Europe").
 * The approved template (website_enquiry_received) also has a "visit our
 * website" button on a Sandesh tracking link with a {{1}} in it, so a link is
 * always sent for it: SANDESH_WELCOME_BUTTON_URL, or the website by default.
 * Set SANDESH_WELCOME_BUTTON_URL to "none" for a template without that button.
 * Emails an alert (max once per 30 min) when Sandesh refuses the message.
 */
export async function sendWelcomeWhatsApp(input: {
  phone?: string | null;
  name?: string | null;
  interest?: string | null;
}): Promise<SandeshSendResult> {
  const templateName = process.env.SANDESH_TEMPLATE_WELCOME;
  if (!templateName) return { ok: false, skipped: true, error: "SANDESH_TEMPLATE_WELCOME not set (welcome message is off)" };
  if (!input.phone) return { ok: false, skipped: true, error: "No phone number" };

  const firstName = input.name?.trim().split(/\s+/)[0] || "there";
  const buttonUrl = process.env.SANDESH_WELCOME_BUTTON_URL?.trim() || "https://shivatravelconsultant.in/";
  const result = await sendSandeshTemplate({
    phone: input.phone,
    templateName,
    name: input.name,
    data: [firstName, input.interest?.trim() || "overseas"],
    buttonValue: buttonUrl.toLowerCase() === "none" ? undefined : [buttonUrl],
  });

  // A bad number is the visitor's typo, not something to email about.
  const badNumber = result.skipped && /usable WhatsApp number/.test(result.error || "");
  if (!result.ok && !badNumber) {
    try {
      const { sendAlert } = await import("./alertEmail");
      await sendAlert({
        key: "sandesh-welcome-failed",
        subject: "A website enquiry did NOT get its WhatsApp welcome message",
        message:
          `Sandesh Chat didn't send the "${templateName}" template (${result.error || "no response"}). ` +
          "Usual causes: the Sandesh wallet is empty, the template was renamed, paused or rejected, " +
          "or the Sandesh token changed (update SANDESH_AUTH_TOKEN in Vercel). " +
          "The lead itself is saved on https://shivatravelconsultant.in/admin/leads and in Sangam.",
        context: { name: input.name ?? null, phone: input.phone, interest: input.interest ?? null, sandeshError: result.error ?? null },
      });
    } catch (err) {
      console.error("[sandesh] couldn't send failure alert:", err);
    }
  }
  return result;
}

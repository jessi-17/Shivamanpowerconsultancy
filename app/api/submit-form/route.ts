import { NextResponse, after } from "next/server";
import { insertLead } from "../../_lib/db";
import { pushLeadToSangam } from "../../_lib/sangam";
import { sendWelcomeWhatsApp } from "../../_lib/sandesh";

export async function POST(req: Request) {
  try {
    const { yourname, phone, email, interest, trade, experience, message, whatsappUpdates } = await req.json();

    if (!yourname || !email)
      return NextResponse.json({ success: false, message: "Missing fields" }, { status: 400 });

    // The "Send me job updates on WhatsApp" box (Meta needs opt-in before
    // marketing templates). Written into the Sangam description the same way the
    // Sandesh chatbot does, so Sangam workflows can check one phrase for both.
    // Left out when an older copy of the form didn't send it.
    const optIn = whatsappUpdates === true ? "Yes" : whatsappUpdates === false ? "No" : null;

    await insertLead({
      type: "general",
      name: yourname,
      email,
      phone: phone || null,
      data: { interest, trade, experience, message, ...(optIn ? { whatsappUpdates: optIn } : {}) },
    });

    // after(): reply to the visitor right away, but keep the serverless function
    // alive until the Sangam push finishes (a bare un-awaited promise can be cut
    // off by Vercel once the response is sent).
    after(async () => {
      const r = await pushLeadToSangam({
        name: yourname,
        email,
        phone,
        country: interest,
        trade,
        description:
          [
            message,
            experience ? `Experience: ${experience}` : null,
            optIn ? `Job updates on WhatsApp: ${optIn}` : null,
          ]
            .filter(Boolean)
            .join("\n\n") || null,
      });
      if (!r.ok && !r.skipped) console.error("[sangam] push failed (non-blocking):", r.error);
    });

    // WhatsApp "we got your enquiry" template through Sandesh Chat. Off until
    // SANDESH_TEMPLATE_WELCOME names an approved template.
    if (phone) {
      after(async () => {
        const w = await sendWelcomeWhatsApp({ phone, name: yourname, interest });
        if (!w.ok) console[w.skipped ? "warn" : "error"]("[sandesh] welcome WhatsApp not sent:", w.error);
      });
    }

    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("submit-form error:", err);
    return NextResponse.json({ success: false, error: (err as Error).message }, { status: 500 });
  }
}

import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { supabaseAdmin } from "@/integrations/supabase/client.server";

const inputSchema = z.object({
  email: z.string().trim().email().max(255),
});

export const joinWaitlist = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => inputSchema.parse(input))
  .handler(async ({ data }) => {
    const email = data.email.toLowerCase();

    // Insert (ignore duplicate)
    const { error } = await supabaseAdmin
      .from("waitlist")
      .insert({ email })
      .select()
      .single();

    if (error && !error.message.includes("duplicate")) {
      console.error("Waitlist insert failed:", error);
      return { ok: false, error: "Failed to join. Try again." };
    }

    // Send acknowledgement email via Resend
    const RESEND_API_KEY = process.env.RESEND_API_KEY;
    if (!RESEND_API_KEY) {
      console.warn("RESEND_API_KEY missing — skipping email send");
      return { ok: true, emailed: false };
    }

    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${RESEND_API_KEY}`,
        },
        body: JSON.stringify({
          from: "Bullion Sea <onboarding@resend.dev>",
          to: [email],
          subject: "You're on the Bullion Sea waitlist 🪙",
          html: `
            <div style="font-family:Inter,Arial,sans-serif;background:#0b0b0b;color:#f5f0e0;padding:32px;border-radius:16px;max-width:560px;margin:auto">
              <h1 style="font-size:24px;color:#d4af37;margin:0 0 16px">Welcome aboard.</h1>
              <p style="font-size:15px;line-height:1.6;color:#cfcabd;margin:0 0 16px">
                Thanks for joining the Bullion Sea waitlist. You're now reserved as one of our founding holders — zero fees for life and exclusive vault access await.
              </p>
              <p style="font-size:15px;line-height:1.6;color:#cfcabd;margin:0 0 24px">
                In the meantime, you can explore our trading desk preview:
              </p>
              <a href="https://bullionsea.lovable.app/" style="display:inline-block;background:linear-gradient(135deg,#d4af37,#f5d676);color:#0b0b0b;padding:12px 24px;border-radius:999px;text-decoration:none;font-weight:600">Visit Trading Desk →</a>
              <p style="font-size:12px;color:#777;margin:32px 0 0">© Bullion Sea. All gold reserved.</p>
            </div>
          `,
        }),
      });
      if (!res.ok) {
        const body = await res.text();
        console.error("Resend send failed:", res.status, body);
        return { ok: true, emailed: false };
      }
      return { ok: true, emailed: true };
    } catch (err) {
      console.error("Resend request error:", err);
      return { ok: true, emailed: false };
    }
  });

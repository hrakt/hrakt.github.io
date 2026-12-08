// POST /api/contact — sends a contact-form message to the site owner by
// email through Resend (https://resend.com).
//
// Environment variables (set them in Vercel → Project → Settings →
// Environment Variables, and in .env.local for local testing):
//   RESEND_API_KEY  required. Without it the route answers 503 and the form
//                   shows the email address instead.
//   CONTACT_TO      where messages go. Defaults to hello@hrak.dev.
//   CONTACT_FROM    sender. Defaults to Resend's test sender, which can only
//                   deliver to the address that owns the Resend account;
//                   set it to an address on a domain verified in Resend.

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const LIMITS = { name: 100, email: 200, message: 5000 };

const clean = (value, max) =>
  typeof value === "string" ? value.trim().slice(0, max) : "";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    res.setHeader("Allow", "POST");
    return res.status(405).json({ error: "method_not_allowed" });
  }

  const body = req.body || {};

  // Honeypot: a field people never see. Bots fill it in; pretend success.
  if (clean(body.company, 200)) {
    return res.status(200).json({ ok: true });
  }

  const name = clean(body.name, LIMITS.name);
  const email = clean(body.email, LIMITS.email);
  const message = clean(body.message, LIMITS.message);

  const errors = {};
  if (!name) errors.name = "Add your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Add an email address I can reply to.";
  if (message.length < 2) errors.message = "Write a message.";
  if (Object.keys(errors).length) {
    return res.status(400).json({ error: "invalid", fields: errors });
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return res.status(503).json({ error: "not_configured" });
  }

  // No line breaks in the subject, so nothing can be smuggled into headers.
  const subject = `New message from ${name.replace(/[\r\n]+/g, " ")} via hrak.dev`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM || "hrak.dev <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO || "hello@hrak.dev"],
        reply_to: email,
        subject,
        text: `${message}\n\n— ${name} <${email}>`,
      }),
    });

    if (!response.ok) {
      console.error("Resend error", response.status, await response.text());
      return res.status(502).json({ error: "send_failed" });
    }

    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("Resend request failed", err);
    return res.status(502).json({ error: "send_failed" });
  }
}

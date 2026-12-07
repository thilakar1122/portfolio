/* Vercel serverless function: POST /api/contact
   Sends the contact form to your inbox through your own Gmail account (SMTP).
   Set these in Vercel → Project → Settings → Environment Variables, then redeploy:
     GMAIL_USER          your Gmail address, e.g. you@gmail.com
     GMAIL_APP_PASSWORD  a 16-character Gmail App Password (not your normal password)
     CONTACT_TO          optional: where messages go (defaults to GMAIL_USER) */
const nodemailer = require("nodemailer");

const LIMITS = { name: 100, email: 200, subject: 150, message: 5000 };
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const oneLine = s => String(s).replace(/[\r\n]+/g, " ").trim();

module.exports = async (req, res) => {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ ok: false, error: "Method not allowed" }); }

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch { body = {}; } }
  body = body || {};

  if (body._gotcha) return res.status(200).json({ ok: true });          // honeypot: pretend success for bots

  const data = {};
  for (const [k, max] of Object.entries(LIMITS)) data[k] = String(body[k] ?? "").trim().slice(0, max);
  if (!data.name || !data.subject || data.message.length < 10 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email))
    return res.status(400).json({ ok: false, error: "Please fill in every field with valid details." });

  const { GMAIL_USER, GMAIL_APP_PASSWORD, CONTACT_TO } = process.env;
  if (!GMAIL_USER || !GMAIL_APP_PASSWORD) return res.status(500).json({ ok: false, error: "not-configured" });

  try {
    const transporter = nodemailer.createTransport({ service: "gmail", auth: { user: GMAIL_USER, pass: GMAIL_APP_PASSWORD.replace(/\s+/g, "") } });
    await transporter.sendMail({
      from: `"Portfolio contact" <${GMAIL_USER}>`,
      to: CONTACT_TO || GMAIL_USER,
      replyTo: `"${oneLine(data.name).replace(/"/g, "")}" <${oneLine(data.email)}>`,
      subject: `Portfolio: ${oneLine(data.subject)}`,
      text: `Name: ${data.name}\nEmail: ${data.email}\nSubject: ${data.subject}\n\n${data.message}`,
      html: `<p><b>Name:</b> ${esc(data.name)}<br><b>Email:</b> ${esc(data.email)}<br><b>Subject:</b> ${esc(data.subject)}</p><p style="white-space:pre-wrap">${esc(data.message)}</p>`
    });
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error("contact: send failed", err && err.message);
    return res.status(502).json({ ok: false, error: "send-failed" });
  }
};

import { Resend } from "resend";
import { quoteSchema, type QuoteFormValues } from "@/lib/quote-schema";
import { isRateLimited } from "@/lib/rate-limit";

// Placeholders until the real values are supplied (see README's "What
// Claude Code needs from you"): a verified sending domain and a confirmed
// destination inbox. onboarding@resend.dev works for local/dev testing
// without any domain verification.
//
// QUOTE_TO_EMAIL is deliberately only ever read from the environment, never
// hardcoded here — set it in Vercel to whatever inbox should actually
// receive enquiries. The site shows no public contact address at all;
// the form is the only way in.
const FROM_EMAIL =
  process.env.RESEND_FROM_EMAIL || "Ashva Website <onboarding@resend.dev>";
const TO_EMAIL = process.env.QUOTE_TO_EMAIL || "hello@ashva.asia";

function composeEmailText(data: QuoteFormValues): string {
  return [
    "New project enquiry from the Ashva website",
    "",
    `Name: ${data.name}`,
    `Company: ${data.company}`,
    `Email: ${data.email}`,
    `Based in: ${data.country || "—"}`,
    `Team size: ${data.teamSize || "—"}`,
    `What they need: ${data.needs.length ? data.needs.join(", ") : "—"}`,
    `Current system: ${data.currentSystem || "—"}`,
    `Timeline: ${data.timeline || "—"}`,
    "",
    "Message:",
    data.message || "—",
  ].join("\n");
}

export async function POST(request: Request) {
  const forwardedFor = request.headers.get("x-forwarded-for");
  const ip = forwardedFor?.split(",")[0]?.trim() || "unknown";

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return Response.json({ error: "Invalid request body." }, { status: 400 });
  }

  const parsed = quoteSchema.safeParse(body);
  if (!parsed.success) {
    const fields: Record<string, string> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in fields)) {
        fields[key] = issue.message;
      }
    }
    return Response.json(
      { error: "Please check the highlighted fields.", fields },
      { status: 400 },
    );
  }

  const data = parsed.data;

  // Honeypot: a real visitor never fills this in. Pretend success without
  // sending anything, so we don't tip the bot off to which field caught it.
  if (data.website) {
    return Response.json({ ok: true });
  }

  if (isRateLimited(ip)) {
    return Response.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 },
    );
  }

  if (!process.env.RESEND_API_KEY) {
    console.error(
      "RESEND_API_KEY is not set — cannot send quote enquiry email.",
    );
    return Response.json(
      { error: "Email service is not configured yet." },
      { status: 500 },
    );
  }

  const resend = new Resend(process.env.RESEND_API_KEY);
  const { error } = await resend.emails.send({
    from: FROM_EMAIL,
    to: TO_EMAIL,
    replyTo: data.email,
    subject: `Project enquiry — ${data.company || data.name}`,
    text: composeEmailText(data),
  });

  if (error) {
    console.error("Resend error:", error);
    return Response.json(
      { error: "Failed to send your enquiry. Please try again." },
      { status: 502 },
    );
  }

  return Response.json({ ok: true });
}

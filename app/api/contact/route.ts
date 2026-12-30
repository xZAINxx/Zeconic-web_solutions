import { Resend } from "resend";
import {
  buildContactEmailHtml,
  buildContactEmailText,
  type ContactPayload,
} from "@/lib/contactEmail";

export const runtime = "nodejs";

const ALLOWED_PROJECT_TYPES = new Set([
  "website",
  "ai-chatbot",
  "social-media",
  "unsure",
]);

function badRequest(message: string) {
  return Response.json({ ok: false, error: message }, { status: 400 });
}

function serverError(message: string) {
  return Response.json({ ok: false, error: message }, { status: 500 });
}

export async function POST(req: Request) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return badRequest("Invalid JSON body.");
  }
  if (!body || typeof body !== "object" || Array.isArray(body))
    return badRequest("Invalid contact details.");

  const field = (key: keyof ContactPayload) => {
    const value = (body as Partial<ContactPayload>)[key];
    return typeof value === "string" ? value.trim() : "";
  };
  const name = field("name");
  const email = field("email");
  const projectType = field("projectType");
  const message = field("message");

  if (!name || name.length > 200 || /[\r\n]/.test(name))
    return badRequest("Name is required.");
  if (!email || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))
    return badRequest("A valid email is required.");
  if (!ALLOWED_PROJECT_TYPES.has(projectType))
    return badRequest("Project type is required.");
  if (!message || message.length < 5 || message.length > 5000)
    return badRequest("Message must be between 5 and 5000 characters.");

  const deliveryError =
    "We couldn’t send your message. Please try again later or contact us directly.";
  if (!apiKey || !to || !from) return serverError(deliveryError);

  const payload: ContactPayload = { name, email, projectType, message };

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to,
      subject: `Project inquiry from ${name} (${projectType})`,
      replyTo: email,
      html: buildContactEmailHtml(payload),
      text: buildContactEmailText(payload),
    });

    if (error) {
      console.error("Resend error:", error);
      return serverError(deliveryError);
    }

    return Response.json({ ok: true });
  } catch (err) {
    console.error("Contact POST exception:", err);
    return serverError(deliveryError);
  }
}

import { getScope } from "@/lib/scope";
import { contactDelivery } from "@/lib/contactDelivery";
import ContactForm from "@/components/contact/ContactForm";
import ContactHero from "@/components/contact/ContactHero";
import { pageMetadata } from "@/lib/metadata";
import "./contact.css";

export const metadata = pageMetadata(
  "/contact",
  "Contact",
  "Get in touch with Zeconic Web Solutions. Request a free discovery call or send us a message about your project.",
);

type Query = Record<string, string | string[] | undefined>;

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Query>;
}) {
  const { service, plan, request, needs } = await searchParams;
  const selection =
    typeof plan === "string" && ["Starter", "Growth", "Pro"].includes(plan)
      ? plan
      : "";
  const initialType =
    typeof service === "string" &&
    ["website", "ai-chatbot", "social-media"].includes(service)
      ? service
      : "";
  const { selected } = getScope(
    typeof needs === "string" ? needs.split(",") : [],
  );
  const extras = selected.length
    ? "I need " +
      new Intl.ListFormat("en-US").format(
        selected.map((option) => option.detail),
      ) +
      ". "
    : "";
  const message = selection
    ? `I’d like a quote for the ${selection} package. ${extras}`
    : request === "call"
      ? "I’d like to schedule a discovery call. "
      : "";
  return (
    <div className="contact-layout page-intro">
      <ContactHero call={request === "call" && !selection} />
      <ContactForm
        key={message + initialType}
        canSend={Boolean(contactDelivery())}
        hasPackage={!!selection}
        initialType={selection ? "website" : initialType}
        initialMessage={message}
      />
    </div>
  );
}

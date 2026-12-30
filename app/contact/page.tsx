import { getScope } from "@/lib/scope";
import ContactForm from "@/components/contact/ContactForm";
import ContactHero from "@/components/contact/ContactHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "Contact | Zeconic Web Solutions" },
  description:
    "Get in touch with Zeconic Web Solutions. Book a free discovery call or send us a message about your project.",
};

type Query = Record<string, string | string[] | undefined>;

export default function ContactPage({ searchParams }: { searchParams: Query }) {
  const { service, plan, request } = searchParams;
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
    typeof searchParams.needs === "string" ? searchParams.needs.split(",") : [],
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
    <>
      <ContactHero />
      <ContactForm
        key={message + initialType}
        initialType={selection ? "website" : initialType}
        initialMessage={message}
      />
    </>
  );
}

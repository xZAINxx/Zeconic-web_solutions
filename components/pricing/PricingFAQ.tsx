"use client";

import { Plus, Minus } from "lucide-react";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { useState } from "react";

type Faq = { q: string; a: string };

const faqs: Faq[] = [
  {
    q: "How long does a website take to build?",
    a: "A small site can launch in about two weeks. Allow 2–4 weeks for a larger business website and 6–8 weeks for a complex project or full-stack app. We'll give you a realistic timeline in your proposal.",
  },
  {
    q: "Do I need to pay for hosting separately?",
    a: "We deploy to Vercel and confirm any hosting fees in your proposal. Domain registration is separate.",
  },
  {
    q: "Can I update my website myself after it's live?",
    a: "Yes. We can add a content editor and show you how to update text and images yourself.",
  },
  {
    q: "What's the difference between the one-time fee and a retainer?",
    a: "The one-time fee covers your build and launch. A monthly retainer covers ongoing updates, hosting management, performance monitoring, and chatbot tuning. Retainers are optional.",
  },
  {
    q: "Can we work together remotely?",
    a: "Yes. We work with businesses across the US by video call and email.",
  },
  {
    q: "What do you need from me to get started?",
    a: "Bring a description of your business and a rough budget. If you have an existing site, send us the link so we can review it before the call.",
  },
];

export default function PricingFAQ() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <SectionWrapper className="grid items-start gap-8 border-t border-border md:grid-cols-[2fr_3fr]">
      <h2 className="section-title">Common questions</h2>
      <div className="divide-y divide-border">
        {faqs.map((faq, i) => (
          <div key={faq.q}>
            <h3>
              <button
                type="button"
                aria-expanded={open === i}
                aria-controls={"answer-" + i}
                onClick={() => setOpen(open === i ? null : i)}
                className="flex w-full items-center justify-between gap-4 py-5 text-left font-body font-medium hover:text-primary"
              >
                {faq.q}
                <span
                  className="grid h-6 w-6 shrink-0 place-items-center"
                  aria-hidden
                >
                  {open === i ? <Minus size={19} /> : <Plus size={19} />}
                </span>{" "}
              </button>
            </h3>
            <p
              id={"answer-" + i}
              hidden={open !== i}
              className="max-w-xl pb-6 leading-relaxed text-textSecondary"
            >
              {faq.a}
            </p>
          </div>
        ))}
      </div>
    </SectionWrapper>
  );
}

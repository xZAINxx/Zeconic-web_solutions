"use client";

import { Check, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { options, getScope } from "@/lib/scope";
import * as Tabs from "@radix-ui/react-tabs";
import { motion } from "framer-motion";
import { useState } from "react";

const tiers = [
  {
    name: "Starter",
    description:
      "Introduce one service or campaign and collect inquiries on a single page.",
    includes: [
      "Single-page or landing page",
      "Mobile-first responsive design",
      "Contact form integration",
      "Basic SEO setup",
      "Vercel deployment",
      "2 revision rounds",
    ],
  },
  {
    name: "Growth",
    description:
      "Give each service its own page and see how visitors find your business.",
    includes: [
      "Multi-page site (up to 6 pages)",
      "Custom design system",
      "SEO optimization",
      "Performance tuning",
      "Analytics integration",
      "Content editor (optional)",
      "3 revision rounds",
      "30 days post-launch support",
    ],
  },
  {
    name: "Pro",
    description:
      "Add a chatbot, appointment booking or account access to a custom site or application.",
    includes: [
      "Everything in Growth",
      "AI chatbot integration",
      "Answers based on your business information",
      "Lead capture & booking flows",
      "Customer sign-in and database",
      "Monthly retainer available",
      "Priority support",
    ],
  },
] as const;

type Tier = (typeof tiers)[number];

const comparison = [
  ["Website", "Single page", "Up to 6 pages", "Custom site or app"],
  ["Revisions", "2 rounds", "3 rounds", "3 rounds"],
  ["SEO", "Basic setup", "Optimized", "Optimized"],
  ["Analytics", "—", "Included", "Included"],
  ["Editor", "—", "Optional", "Optional"],
  ["AI chatbot", "—", "—", "Custom trained"],
  ["Support", "—", "30 days", "Priority"],
];

function QuoteLink({ tier }: { tier: Tier }) {
  return (
    <Button
      variant="secondary"
      href={`/contact?plan=${tier.name}`}
      aria-label={`Request a quote for ${tier.name}`}
      className="justify-self-start"
    >
      Request a quote <ArrowRight size={17} aria-hidden />
    </Button>
  );
}

function Comparison() {
  return (
    <div className="plan-comparison">
      <table>
        <caption className="sr-only">
          Website packages compared by feature
        </caption>
        <thead>
          <tr>
            <th scope="col">Feature</th>
            {tiers.map((tier) => (
              <th key={tier.name} scope="col">
                {tier.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {comparison.map(([feature, ...values]) => (
            <tr key={feature}>
              <th scope="row">{feature}</th>
              {values.map((value, i) => (
                <td key={tiers[i].name}>
                  {value === "—" ? (
                    <span aria-label="Not listed" role="img">
                      —
                    </span>
                  ) : (
                    value
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="px-4 py-3 text-sm text-textSecondary">
        A dash means the feature isn’t listed in the package. All plans are
        custom quoted.
      </p>
      <div className="grid gap-3 border-t border-white/10 p-4 sm:grid-cols-3">
        {tiers.map((tier) => (
          <Button
            key={tier.name}
            variant="secondary"
            href={`/contact?plan=${tier.name}`}
          >
            Get {tier.name} quote <ArrowRight size={17} aria-hidden />
          </Button>
        ))}
      </div>
    </div>
  );
}

function PackageRow({ tier }: { tier: Tier }) {
  return (
    <article className="grid items-start gap-7 border-t border-border py-9 md:grid-cols-[2fr_3fr] lg:grid-cols-[2fr_3fr_auto] lg:gap-12">
      <div>
        <h3 className="text-3xl font-semibold tracking-tight md:text-4xl">
          {tier.name}
        </h3>
        <p className="mt-3 max-w-sm leading-relaxed text-textSecondary">
          {tier.description}
        </p>
      </div>
      <ul className="grid gap-x-6 gap-y-3 text-sm leading-relaxed text-textSecondary sm:grid-cols-2">
        {tier.includes.map((item) => (
          <li key={item} className="flex gap-2">
            <Check aria-hidden size={16} className="mt-1" />
            {item}
          </li>
        ))}
      </ul>
      <QuoteLink tier={tier} />
    </article>
  );
}

function Finder({
  needs,
  onChange,
}: {
  needs: string[];
  onChange: (ids: string[]) => void;
}) {
  const { tier, selected } = getScope(needs);
  const plan = tiers[tier];
  const query = new URLSearchParams({ plan: plan.name });
  if (selected.length)
    query.set("needs", selected.map((option) => option.id).join(","));
  return (
    <div className="grid gap-9 border-y border-border py-9 md:grid-cols-[3fr_2fr]">
      <fieldset>
        <legend className="mb-4 text-xl font-semibold">
          What does your website need?
        </legend>
        <p className="mb-3 max-w-md text-textSecondary">
          Start with one page and a contact form. Select any extras you need.
        </p>
        {options.map((option) => (
          <label
            key={option.id}
            className="flex min-h-12 cursor-pointer items-center gap-3 py-2"
          >
            <input
              type="checkbox"
              className="h-5 w-5 shrink-0 accent-primary"
              checked={needs.includes(option.id)}
              onChange={(e) =>
                onChange(
                  e.target.checked
                    ? [...needs, option.id]
                    : needs.filter((id) => id !== option.id),
                )
              }
            />
            {option.label}
          </label>
        ))}
      </fieldset>
      <div className="self-start border-l-2 border-primary pl-6">
        <div aria-live="polite" aria-atomic="true">
          <p className="text-sm text-textSecondary">Suggested package</p>
          <h3 className="mt-2 text-4xl font-semibold tracking-tight">
            {plan.name}
          </h3>
          <p className="my-4 max-w-md leading-relaxed text-textSecondary">
            {tier === 2
              ? "A chatbot or customer accounts need the custom features in Pro."
              : tier === 1
                ? "Growth covers up to six pages, analytics and an optional editor."
                : "Starter covers a single page with an inquiry form."}
          </p>
        </div>
        <Button href={"/contact?" + query.toString()}>
          Get {plan.name} quote <ArrowRight size={17} aria-hidden />
        </Button>
      </div>
    </div>
  );
}

export default function PricingTiers() {
  const [needs, setNeeds] = useState<string[]>([]);
  const [view, setView] = useState("packages");
  return (
    <SectionWrapper className="!py-12 md:!py-16">
      <Tabs.Root value={view} onValueChange={setView}>
        <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
          <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Website packages
          </h2>
          <Tabs.List
            aria-label="Pricing view"
            className="flex rounded-md border border-border p-1"
          >
            {[
              ["packages", "Packages"],
              ["compare", "Compare"],
              ["finder", "Help me choose"],
            ].map(([id, label]) => (
              <Tabs.Trigger
                key={id}
                value={id}
                className="relative min-h-11 rounded px-2 py-2.5 text-xs min-[375px]:text-sm sm:px-4 text-textSecondary hover:text-white data-[state=active]:text-white"
              >
                {view === id && (
                  <motion.span
                    layoutId="plan-view"
                    className="nav-selection"
                    transition={{ duration: 0.2, ease: [0.2, 0.75, 0.25, 1] }}
                  />
                )}
                <span className="relative">{label}</span>
              </Tabs.Trigger>
            ))}
          </Tabs.List>
        </div>
        <Tabs.Content value="packages" className="border-b border-border">
          {tiers.map((tier) => (
            <PackageRow key={tier.name} tier={tier} />
          ))}
        </Tabs.Content>
        <Tabs.Content value="compare">
          <Comparison />
        </Tabs.Content>
        <Tabs.Content value="finder">
          <Finder needs={needs} onChange={setNeeds} />
        </Tabs.Content>
      </Tabs.Root>
      <p className="mt-7 text-sm text-textSecondary">
        Monthly retainers available for hosting, updates, and chatbot tuning.
      </p>
    </SectionWrapper>
  );
}

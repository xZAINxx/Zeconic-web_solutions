"use client";

import {
  Check,
  ArrowRight,
  ArrowUpRight,
  Layers,
  ChartColumn,
  PencilLine,
  MessagesSquare,
  KeyRound,
  RotateCcw,
} from "lucide-react";
import { Button } from "@/components/ui/Button";
import { options, getScope } from "@/lib/scope";
import * as Tabs from "@radix-ui/react-tabs";
import { motion, useReducedMotion } from "framer-motion";
import { useState } from "react";

const tiers = [
  {
    name: "Starter",
    description:
      "Introduce one service or campaign and collect inquiries on a single page.",
    includes: [
      "One page for a service or campaign",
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
      "Search-friendly page structure",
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
  const icons = [Layers, PencilLine, ChartColumn, MessagesSquare, KeyRound];
  return (
    <div className="scope-finder">
      <fieldset>
        <legend>What does your site need?</legend>
        <p>One page and a contact form are included to start.</p>
        {options.map((option, i) => {
          const Icon = icons[i];
          return (
            <label key={option.id}>
              <Icon aria-hidden size={19} />
              <span>{option.label}</span>
              <input
                type="checkbox"
                checked={needs.includes(option.id)}
                onChange={(e) =>
                  onChange(
                    e.target.checked
                      ? [...needs, option.id]
                      : needs.filter((id) => id !== option.id),
                  )
                }
              />
            </label>
          );
        })}
      </fieldset>
      <div className="scope-result paper">
        <div className="scope-label">
          <p>Suggested package</p>
          <button
            type="button"
            disabled={!needs.length}
            onClick={() => onChange([])}
          >
            <RotateCcw size={15} aria-hidden />
            Reset
          </button>
        </div>
        <div aria-live="polite" aria-atomic="true">
          <div className="plan-result" key={tier}>
            <svg
              viewBox="0 0 134 118"
              aria-hidden
              fill="none"
              stroke="#172e4b"
              strokeWidth="1.5"
              strokeLinejoin="round"
            >
              {[0, 1, 2].slice(0, tier + 1).map((i) => (
                <g
                  key={i}
                  transform={"translate(0 " + (22 * (1 - i) + 22) + ")"}
                >
                  <path d="M4 29 67 3 130 29V38L67 67 4 38Z" fill="#b0c4df" />
                  <path d="M4 29 67 3 130 29 67 57Z" fill="#e3edfa" />
                  <path d="M4 29 67 57V67L4 38Z" fill="#45678f" />
                  <path d="m27 29 40-17 40 17-40 18Z" />
                  <path d="M69 20 50 28l17 7 19-8M50 33l17 7 19-8" />
                </g>
              ))}
            </svg>
            <h3>{plan.name}</h3>
            <p>
              {tier === 2
                ? "Pro covers a custom site with a chatbot, customer accounts or both."
                : tier === 1
                  ? "Growth covers up to six pages, analytics and an optional editor."
                  : "Starter covers a single page with an inquiry form."}
            </p>
          </div>
        </div>
        <Button href={"/contact?" + query.toString()}>
          Get {plan.name} quote <ArrowUpRight size={17} aria-hidden />
        </Button>
      </div>
    </div>
  );
}

export default function PricingTiers() {
  const [needs, setNeeds] = useState<string[]>([]);
  const [view, setView] = useState("finder");
  const reduce = useReducedMotion();
  return (
    <section className="pricing-tool" aria-label="Website packages">
      <Tabs.Root value={view} onValueChange={setView}>
        <h2 className="sr-only">Website packages</h2>
        <Tabs.List className="pricing-views" aria-label="Pricing view">
          {[
            ["finder", "Help me choose"],
            ["compare", "Compare"],
            ["packages", "Packages"],
          ].map(([id, label]) => (
            <Tabs.Trigger key={id} value={id}>
              {view === id && (
                <motion.span
                  layoutId={reduce ? undefined : "plan-view"}
                  className="nav-selection"
                  transition={{ duration: 0.2, ease: [0.2, 0.75, 0.25, 1] }}
                />
              )}
              <span className="relative">{label}</span>
            </Tabs.Trigger>
          ))}
        </Tabs.List>
        <Tabs.Content value="finder">
          <Finder needs={needs} onChange={setNeeds} />
        </Tabs.Content>
        <Tabs.Content value="compare">
          <Comparison />
        </Tabs.Content>
        <Tabs.Content value="packages">
          {tiers.map((tier) => (
            <PackageRow key={tier.name} tier={tier} />
          ))}
        </Tabs.Content>
      </Tabs.Root>
      <noscript>
        {tiers.map((tier) => (
          <PackageRow key={tier.name} tier={tier} />
        ))}
      </noscript>
      <p className="price-support">
        Hosting, site updates and chatbot tuning are available on a monthly
        retainer.
      </p>
    </section>
  );
}

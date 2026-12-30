"use client";

import { Button } from "@/components/ui/Button";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { motion } from "framer-motion";
import { useState } from "react";

const tiers = [
  {
    name: "Starter",
    tagline: "Get online fast",
    description:
      "Clean, professional web presence without the complexity. Built fast, ships in days.",
    includes: [
      "Single-page or landing page",
      "Mobile-first responsive design",
      "Contact form integration",
      "Basic SEO setup",
      "Vercel deployment",
      "2 revision rounds",
    ],
    featured: false,
    accentColor: "#76D3FF",
  },
  {
    name: "Growth",
    tagline: "Most popular",
    description:
      "A full multi-page website built to convert visitors into customers. Everything you need to compete online.",
    includes: [
      "Multi-page site (up to 6 pages)",
      "Custom design system",
      "SEO optimization",
      "Performance tuning",
      "Analytics integration",
      "CMS integration (optional)",
      "3 revision rounds",
      "30 days post-launch support",
    ],
    featured: true,
    accentColor: "#B09DFF",
  },
  {
    name: "Pro",
    tagline: "Full-stack & AI",
    description:
      "The full package — custom site or app plus a custom-trained AI chatbot to automate customer interactions.",
    includes: [
      "Everything in Growth",
      "AI chatbot integration",
      "Custom-trained on your business",
      "Lead capture & booking flows",
      "Full-stack features (auth, DB)",
      "Monthly retainer available",
      "Priority support",
    ],
    featured: false,
    accentColor: "#E89DFF",
  },
] as const;

type Tier = (typeof tiers)[number];

const comparison = [
  ["Website", "Single page", "Up to 6 pages", "Custom site or app"],
  ["Revisions", "2 rounds", "3 rounds", "3 rounds"],
  ["SEO", "Basic setup", "Optimized", "Optimized"],
  ["Analytics", "—", "Included", "Included"],
  ["CMS", "—", "Optional", "Optional"],
  ["AI chatbot", "—", "—", "Custom trained"],
  ["Support", "—", "30 days", "Priority"],
];

function QuoteLink({ tier }: { tier: Tier }) {
  return (
    <Button
      variant={tier.featured ? "aurora" : "secondary"}
      href={`/contact?plan=${tier.name}`}
      aria-label={`Request a quote for ${tier.name}`}
      className="w-full"
    >
      Request a quote →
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
            variant={tier.featured ? "aurora" : "secondary"}
            href={`/contact?plan=${tier.name}`}
          >
            Get {tier.name} quote →
          </Button>
        ))}
      </div>
    </div>
  );
}

function TierCard({ tier }: { tier: Tier }) {
  return (
    <article
      className={`flex flex-col gap-6 rounded-2xl border p-6 xl:p-8 ${
        tier.featured
          ? "border-accent/50 bg-accent/[0.08]"
          : "border-white/10 bg-surface/60"
      }`}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-2xl font-semibold tracking-tight">{tier.name}</h3>
          <span
            className="rounded-full border px-2.5 py-1 text-xs font-medium"
            style={{
              color: tier.accentColor,
              background: tier.accentColor + "12",
              borderColor: tier.accentColor + "40",
            }}
          >
            {tier.tagline}
          </span>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-textSecondary lg:min-h-24">
          {tier.description}
        </p>
      </div>
      <ul className="flex flex-1 flex-col gap-3 border-t border-white/10 pt-6">
        {tier.includes.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-sm text-textSecondary"
          >
            <span aria-hidden style={{ color: tier.accentColor }}>
              ✓
            </span>
            {item}
          </li>
        ))}
      </ul>
      <QuoteLink tier={tier} />
    </article>
  );
}

export default function PricingTiers() {
  const [view, setView] = useState("Packages");
  return (
    <SectionWrapper className="!py-12 md:!py-16">
      <div className="mb-7 flex flex-wrap items-center justify-between gap-5">
        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
          Website packages
        </h2>
        <div
          role="group"
          aria-label="Pricing view"
          className="glass flex rounded-full p-1"
        >
          {["Packages", "Compare"].map((label) => (
            <button
              key={label}
              type="button"
              onClick={() => setView(label)}
              aria-pressed={view === label}
              className="relative rounded-full px-5 py-2.5 text-sm text-textSecondary hover:text-white aria-pressed:text-white"
            >
              {view === label && (
                <motion.span
                  layoutId="plan-view"
                  className="nav-selection"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span className="relative">{label}</span>
            </button>
          ))}
        </div>
      </div>
      {view === "Compare" ? (
        <Comparison />
      ) : (
        <div className="grid gap-5 lg:grid-cols-3">
          {tiers.map((tier) => (
            <TierCard key={tier.name} tier={tier} />
          ))}
        </div>
      )}
      <p className="mt-7 text-center text-sm text-textSecondary">
        Monthly retainers available for hosting, updates, and chatbot tuning.
      </p>
    </SectionWrapper>
  );
}

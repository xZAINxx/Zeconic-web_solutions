import { ArrowRight } from "lucide-react";
import { ServiceDrawing } from "./ServiceDrawing";
import type { Service } from "@/lib/services";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { Button } from "@/components/ui/Button";

export default function ServiceBlock({ service }: { service: Service }) {
  return (
    <SectionWrapper
      id={service.id}
      className="grid gap-10 border-t border-border md:grid-cols-[2fr_3fr] md:gap-16"
    >
      <div>
        <h2 className="section-title">{service.title}</h2>
        <p className="mb-7 mt-5 leading-relaxed text-textSecondary">
          {service.description}
        </p>
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Button
            href={"/contact?service=" + service.projectType}
            aria-label={"Request a quote for " + service.title}
          >
            Request a quote <ArrowRight aria-hidden size={18} />
          </Button>
          <div className="w-20 lg:w-28">
            <ServiceDrawing type={service.projectType} />
          </div>
        </div>
      </div>
      <div>
        <dl className="divide-y divide-border">
          {service.features.map((feature) => (
            <div
              key={feature.title}
              className="grid gap-2 py-5 first:pt-0 lg:grid-cols-[2fr_3fr]"
            >
              <dt className="font-semibold">{feature.title}</dt>
              <dd className="text-textSecondary">{feature.description}</dd>
            </div>
          ))}
        </dl>
        <details className="border-y border-border">
          <summary className="cursor-pointer py-4 font-medium hover:text-primary">
            Who it’s for and how it works
          </summary>
          <p className="text-textSecondary">{service.idealFor.join(" · ")}</p>
          <ol className="my-5 list-decimal space-y-1 pl-5">
            {service.process.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </details>
      </div>
    </SectionWrapper>
  );
}

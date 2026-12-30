import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { services } from "@/lib/services";
import { SectionWrapper } from "@/components/ui/SectionWrapper";
import { ServiceDrawing } from "@/components/services/ServiceDrawing";

export function ServicesPreview() {
  return (
    <section className="paper" aria-labelledby="service-title">
      <SectionWrapper as="div">
        <h2 id="service-title" className="section-title mb-10">
          What we build
        </h2>
        {services.map((service) => (
          <Link
            key={service.id}
            href={"/services#" + service.id}
            className="service-link group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 border-t border-border py-7 md:grid-cols-[1fr_2fr_3fr_auto]"
          >
            <ServiceDrawing type={service.projectType} />
            <h3 className="col-start-1 text-[clamp(1.55rem,2.55vw,2.4rem)] font-semibold leading-tight tracking-tight group-hover:underline group-hover:underline-offset-4 md:col-start-2">
              {service.title}
            </h3>
            <p className="col-start-1 max-w-md leading-relaxed text-textSecondary md:col-start-3 lg:text-lg">
              {service.tagline}
            </p>
            <span
              aria-hidden
              className="col-start-2 row-start-1 text-3xl transition-transform motion-safe:group-hover:translate-x-1 md:col-start-4"
            >
              <ArrowRight aria-hidden size={25} />
            </span>
          </Link>
        ))}
      </SectionWrapper>
    </section>
  );
}

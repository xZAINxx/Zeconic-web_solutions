"use client";
import {
  ArrowUpRight,
  PanelsTopLeft,
  MessagesSquare,
  GalleryHorizontalEnd,
} from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { useState } from "react";
import { services } from "@/lib/services";
import { ServiceDemo } from "@/components/services/ServiceDemo";

const icons = [PanelsTopLeft, MessagesSquare, GalleryHorizontalEnd];

export function ServicesPreview() {
  const [active, setActive] = useState(1);
  const reduce = useReducedMotion();
  return (
    <section className="paper service-sampler" aria-labelledby="service-title">
      <div className="sampler-layout">
        <div>
          <h2 id="service-title" className="section-title">
            What we build
          </h2>
          <div className="service-choices">
            {services.map((service, i) => {
              const Icon = icons[i];
              return (
                <div
                  className="service-choice"
                  key={service.id}
                  data-active={active === i}
                >
                  <h3>
                    <button
                      type="button"
                      aria-pressed={active === i}
                      aria-controls="service-demo"
                      onClick={() => setActive(i)}
                    >
                      <Icon size={24} aria-hidden />
                      {service.title}
                    </button>
                  </h3>
                  <Link
                    aria-label={"Explore " + service.title}
                    title={"Explore " + service.title}
                    href={"/services#" + service.id}
                  >
                    <ArrowUpRight size={22} aria-hidden />
                  </Link>
                  <p>{service.tagline}</p>
                  {active === i && (
                    <motion.span
                      layoutId={reduce ? undefined : "demo-cursor"}
                      className="choice-rule"
                      transition={{
                        duration: 0.235,
                        ease: [0.2, 0.75, 0.25, 1],
                      }}
                    />
                  )}
                </div>
              );
            })}
          </div>
        </div>
        <div
          id="service-demo"
          className="service-live"
          role="region"
          aria-label={services[active].title + " example"}
        >
          <div key={active} className="demo-change">
            <ServiceDemo type={services[active].projectType} />
          </div>
        </div>
      </div>
    </section>
  );
}

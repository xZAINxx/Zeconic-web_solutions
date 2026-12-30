import { ArrowUpRight, Plus } from "lucide-react";
import type { Service } from "@/lib/services";
import { ServiceDemo } from "./ServiceDemo";
import { Button } from "@/components/ui/Button";

export default function ServiceBlock({ service }: { service: Service }) {
  return (
    <section
      className={
        "service-chapter " +
        (service.projectType === "ai-chatbot" ? "paper" : "")
      }
      id={service.id}
    >
      <div className="chapter-layout">
        <div className="chapter-copy">
          <h2>{service.title}</h2>
          <p>{service.description}</p>
          <Button
            href={"/contact?service=" + service.projectType}
            aria-label={"Request a quote for " + service.title}
          >
            Request a quote <ArrowUpRight size={18} aria-hidden />
          </Button>
          <div className="chapter-more">
            <details>
              <summary>
                What’s included
                <Plus size={18} aria-hidden />
              </summary>
              <dl>
                {service.features.map((feature) => (
                  <div key={feature.title}>
                    <dt>{feature.title}</dt>
                    <dd>{feature.description}</dd>
                  </div>
                ))}
              </dl>
            </details>
            <details>
              <summary>
                Who it’s for
                <Plus size={18} aria-hidden />
              </summary>
              <ul>
                {service.idealFor.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </details>
            <details>
              <summary>
                How the work unfolds
                <Plus size={18} aria-hidden />
              </summary>
              <ol>
                {service.process.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ol>
            </details>
          </div>
        </div>
        <div className="chapter-visual">
          <ServiceDemo
            type={service.projectType}
            priority={service.projectType === "website"}
          />
        </div>
      </div>
    </section>
  );
}

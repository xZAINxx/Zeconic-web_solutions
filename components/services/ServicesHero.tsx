import { ArrowDown } from "lucide-react";
import { services } from "@/lib/services";

export default function ServicesHero() {
  return (
    <div className="services-intro page-intro">
      <h1 className="content-title">Services</h1>
      <nav aria-label="Explore services">
        {services.map((s, i) => (
          <a key={s.id} href={"#" + s.id}>
            {["Websites", "AI chatbots", "Social media"][i]}
            <ArrowDown size={16} aria-hidden />
          </a>
        ))}
      </nav>
    </div>
  );
}

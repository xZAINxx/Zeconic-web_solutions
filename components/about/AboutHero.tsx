import { ArrowDown } from "lucide-react";
import { Structure } from "./Structure";

export default function AboutHero() {
  return (
    <div className="about-opening page-intro">
      <div>
        <h1 className="content-title">
          From blueprints
          <br />
          to websites.
        </h1>
        <p>
          At Zeconic, we prepare quantity takeoffs and schedules for
          contractors. Our web division builds websites and AI tools for small
          businesses across the US.
        </p>
        <a href="#our-site" className="text-link">
          See how the two connect
          <ArrowDown size={18} aria-hidden />
        </a>
      </div>
      <Structure />
    </div>
  );
}

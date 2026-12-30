import Image from "next/image";
import Link from "next/link";
import { CopyrightYear } from "@/components/layout/CopyrightYear";

const navLinks = [
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
] as const;

const services = [
  { href: "/services#web-development", label: "Web development" },
  { href: "/services#ai-chatbots", label: "AI chatbots" },
  { href: "/services#social-media", label: "Social media" },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-border bg-bgDeep">
      <div className="relative mx-auto w-[min(1184px,100%_-_2_*_var(--gutter))] py-16 md:py-20">
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-12 md:gap-8">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-5">
            <Link href="/" className="inline-block max-w-[min(100%,280px)]">
              <Image
                src="/zeconic-logo.png"
                alt="Zeconic Web Solutions"
                width={980}
                height={205}
                sizes="(max-width: 768px) 60vw, 280px"
                className="h-10 w-auto max-w-full object-contain object-left md:h-12"
              />
            </Link>
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-textSecondary">
              Custom websites and AI tools for small businesses across the US.
            </p>
          </div>

          {/* Navigate */}
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold">Navigate</p>
            <ul className="mt-2 flex flex-col">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-11 items-center text-sm text-textSecondary hover:text-primary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-2">
            <p className="text-sm font-semibold">Services</p>
            <ul className="mt-2 flex flex-col">
              {services.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex min-h-11 items-center text-sm text-textSecondary hover:text-primary"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="col-span-2 lg:col-span-3">
            <p className="text-sm font-semibold">Contact</p>
            <div className="mt-2 flex flex-col text-sm text-textSecondary">
              <a
                href="mailto:info@zeconic.com"
                className="inline-flex min-h-11 items-center hover:text-primary"
              >
                info@zeconic.com
              </a>
              <a
                href="tel:+13475258073"
                className="inline-flex min-h-11 items-center hover:text-primary"
              >
                +1 (347) 525-8073
              </a>
              <p className="text-textTertiary">United States</p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-8 md:flex-row">
          <p className="text-xs text-textTertiary">
            © <CopyrightYear /> Zeconic LLC · A division of Zeconic Project
            Solutions
          </p>
        </div>
      </div>
    </footer>
  );
}

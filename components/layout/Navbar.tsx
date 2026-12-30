"use client";

import { ArrowUpRight, Menu, X } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/about", label: "About" },
  { href: "/pricing", label: "Pricing" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduce = useReducedMotion();
  const toggle = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 1024px)");
    const close = () => setOpen(false);
    const outside = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) close();
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("focusin", outside);
    document.addEventListener("keydown", escape);
    desktop.addEventListener("change", close);
    window.addEventListener("popstate", close);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("focusin", outside);
      document.removeEventListener("keydown", escape);
      desktop.removeEventListener("change", close);
      window.removeEventListener("popstate", close);
    };
  }, [open]);

  return (
    <header ref={header} className="site-header">
      <div className="nav-bar">
        <Link
          href="/"
          onClick={() => setOpen(false)}
          className="shrink-0 rounded-lg"
        >
          <Image
            src="/zeconic-logo.png"
            alt="Zeconic Web Solutions"
            width={980}
            height={205}
            preload
            sizes="200px"
            className="nav-logo"
          />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-1 lg:flex">
          {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="nav-link"
            >
              {pathname === href && (
                <motion.span
                  aria-hidden
                  layoutId={reduce ? undefined : "nav-selection"}
                  transition={{ duration: 0.2, ease: [0.2, 0.75, 0.25, 1] }}
                  className="nav-selection"
                />
              )}
              <span className="relative">{label}</span>
            </Link>
          ))}
        </nav>
        <Link
          href="/contact"
          aria-current={pathname === "/contact" ? "page" : undefined}
          className="contact-link"
          onClick={() => setOpen(false)}
        >
          Get in touch
          <ArrowUpRight size={18} aria-hidden />
        </Link>
        <button
          ref={toggle}
          type="button"
          className="icon-control lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        </button>
      </div>
      <nav
        id="mobile-nav"
        aria-label="Mobile"
        hidden={!open}
        className="surface mobile-menu lg:hidden"
      >
        {[...links, { href: "/contact", label: "Contact" }].map(
          ({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="nav-link"
              onClick={() => setOpen(false)}
              aria-current={pathname === href ? "page" : undefined}
            >
              {label}
            </Link>
          ),
        )}
      </nav>
      <noscript>
        <nav
          aria-label="Site links"
          className="mt-2 flex flex-wrap justify-center rounded-2xl bg-surface lg:hidden"
        >
          {[...links, { href: "/contact", label: "Contact" }].map(
            ({ href, label }) => (
              <Link key={href} href={href} className="nav-link">
                {label}
              </Link>
            ),
          )}
        </nav>
      </noscript>
    </header>
  );
}

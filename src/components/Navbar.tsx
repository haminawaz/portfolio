"use client";

import { useEffect, useState, type MouseEvent } from "react";
import { cn } from "@/lib/utils";
import BrandMark from "./BrandMark";
import Magnet from "./reactbits/Magnet";
import PillNav, { type PillNavItem } from "./reactbits/PillNav";

const NAV_ITEMS: PillNavItem[] = [
  { label: "Home", href: "#hero" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Portfolio", href: "#portfolio" },
];

const MOBILE_ITEMS: PillNavItem[] = [
  ...NAV_ITEMS,
  { label: "Contact", href: "#contact" },
];

const SECTION_IDS = ["hero", "skills", "experience", "portfolio", "contact"];

const PILL_NAV_STYLE = {
  theme: "light",
  surface: "glass",
  itemStyle: "plain",
  hoverEffect: "glide",
  indicator: "pill",
  highlightColor: "#10b981",
  highlightTextColor: "#ffffff",
} as const;

function scrollToSection(event: MouseEvent<HTMLElement>, href?: string) {
  if (!href?.startsWith("#")) return;
  const target = document.querySelector(href);
  if (!target) return;
  event.preventDefault();
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeHref, setActiveHref] = useState("#hero");

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Scroll-spy: highlight the section crossing the middle of the viewport.
  useEffect(() => {
    const sections = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveHref(`#${entry.target.id}`);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const contactActive = activeHref === "#contact";

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300",
        isScrolled
          ? "border-slate-200/70 bg-white/70 backdrop-blur-xl"
          : "border-transparent bg-transparent",
      )}
    >
      {/* Desktop */}
      <div className="container hidden h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center md:grid">
        <a
          href="#hero"
          onClick={(event) => scrollToSection(event, "#hero")}
          className="flex items-center gap-2.5 justify-self-start rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-4"
        >
          <BrandMark />
          <span className="text-lg font-bold tracking-tight">Developer</span>
        </a>

        <PillNav
          {...PILL_NAV_STYLE}
          items={NAV_ITEMS}
          activeHref={activeHref}
          collapse="never"
          onItemClick={(item, _index, event) => scrollToSection(event, item.href)}
        />

        <div className="justify-self-end">
          <Magnet padding={40} magnetStrength={4}>
            <a
              href="#contact"
              onClick={(event) => scrollToSection(event, "#contact")}
              aria-current={contactActive ? "page" : undefined}
              className={cn(
                "inline-flex h-11 items-center rounded-full border px-6 text-sm font-semibold transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500 focus-visible:ring-offset-2 active:scale-[0.98]",
                contactActive
                  ? "border-emerald-500 bg-emerald-500 text-white shadow-brand"
                  : "border-slate-200 bg-white/80 text-foreground shadow-soft backdrop-blur hover:border-emerald-500 hover:bg-emerald-500 hover:text-white",
              )}
            >
              Contact us
            </a>
          </Magnet>
        </div>
      </div>

      {/* Mobile */}
      <div className="container flex h-16 items-center md:hidden">
        <PillNav
          {...PILL_NAV_STYLE}
          size="sm"
          logo={<BrandMark className="h-full w-full rounded-md text-[13px] shadow-none" />}
          logoAlt="Back to top"
          logoHref="#hero"
          items={MOBILE_ITEMS}
          activeHref={activeHref}
          collapse="always"
          onItemClick={(item, _index, event) => scrollToSection(event, item.href)}
        />
      </div>
    </header>
  );
}

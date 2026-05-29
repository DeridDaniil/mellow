import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";
import { sectionLinks } from "../../lib/site";
import { ArrowUpRight, CloseIcon, MenuIcon } from "../ui/Icons";

const CTA = { label: "Explore the demo", to: "/#product-preview" } as const;

/**
 * Floating "pill-rail" header — a rounded card sitting 12-16px from the top of
 * the viewport, kept sticky as the page scrolls. Three breakpoint personalities:
 *
 *   • desktop ≥ 1024px : logo · centered nav pill-rail · status chip · CTA
 *   • tablet  768-1023 : logo · compact CTA · menu toggle
 *   • mobile  < 768    : logo · menu toggle
 */
export function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  // Close the mobile menu on route or hash change.
  useEffect(() => {
    setOpen(false);
  }, [location.pathname, location.hash]);

  // Lock body scroll while the panel is open.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Bump the offset shadow slightly once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Esc closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-3 z-50 sm:top-4">
      <div className="container-mellow">
        <div
          className={`flex items-center justify-between gap-3 rounded-2xl border-2 border-ink bg-paper/95 px-3 py-2 backdrop-blur-md transition-shadow duration-200 sm:px-4 sm:py-2.5 ${
            scrolled ? "shadow-offset-sm" : "shadow-offset-xs"
          }`}
        >
          {/* ───── Left: brand ───── */}
          <Logo />

          {/* ───── Center: pill-rail nav (desktop only) ───── */}
          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-0.5 rounded-full border-2 border-dashed border-ink/25 bg-ash/70 p-1">
              {sectionLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="block rounded-full px-3.5 py-1.5 text-sm font-bold text-charcoal/85 transition-all duration-150 hover:bg-paper hover:text-ink hover:shadow-offset-xs"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* ───── Right: status chip + CTA + mobile toggle ───── */}
          <div className="flex items-center gap-2">
            {/* status chip (xl+) */}
            <span className="hidden items-center gap-1.5 rounded-full border-2 border-ink bg-mint px-2.5 py-1 text-xs font-bold xl:inline-flex">
              <span className="relative flex h-2 w-2">
                <span className="absolute inset-0 animate-ping rounded-full bg-accent-deep opacity-60" />
                <span className="relative inline-block h-2 w-2 rounded-full bg-accent-deep" />
              </span>
              Daily flow
            </span>

            {/* CTA — visible at sm and above */}
            <Link
              to={CTA.to}
              className="group hidden h-10 items-center gap-1.5 rounded-full border-2 border-ink bg-accent px-4 text-sm font-bold shadow-offset-xs transition-all duration-150 hover:-translate-x-[2px] hover:-translate-y-[2px] hover:shadow-offset-sm active:translate-x-0 active:translate-y-0 active:shadow-offset-xs sm:inline-flex"
            >
              {CTA.label}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>

            {/* mobile / tablet menu toggle */}
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className={`relative flex h-10 w-10 items-center justify-center rounded-xl border-2 border-ink shadow-offset-xs transition-all duration-200 active:translate-x-[1px] active:translate-y-[1px] active:shadow-none lg:hidden ${
                open ? "rotate-90 bg-accent" : "bg-paper hover:bg-ash"
              }`}
            >
              {open ? (
                <CloseIcon className="h-5 w-5" />
              ) : (
                <MenuIcon className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu panel */}
      <MobileMenu
        open={open}
        onClose={() => setOpen(false)}
        ctaLabel={CTA.label}
        ctaTo={CTA.to}
      />
    </header>
  );
}

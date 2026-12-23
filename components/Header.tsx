"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, Calendar, Menu, Plane, X } from "lucide-react";
import { NAV_LINKS, SITE_CONFIG } from "@/lib/data";
import { AdhinathLogo } from "./AdhinathLogo";
import { useHomestayModals } from "./HomestayModalsContext";

export function Header({
  mainSiteUrl = SITE_CONFIG.mainSiteUrl,
  basePath = "",
}: {
  mainSiteUrl?: string;
  basePath?: string;
} = {}) {
  const resolveHref = (hash: string) => (basePath ? `${basePath}${hash}` : hash);
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { openBooking } = useHomestayModals();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
          scrolled
            ? "bg-brand-dark/95 backdrop-blur-md shadow-md border-b border-white/10 py-3"
            : "bg-gradient-to-b from-[#231710]/85 via-[#231710]/45 to-transparent py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <a
            href={resolveHref("#home")}
            aria-label="Aaditri Villa Inn Varkala Home"
            className="rounded-lg focus-visible:outline-brand-bronze"
          >
            <AdhinathLogo />
          </a>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={resolveHref(item.href)}
                className="text-[13px] font-medium tracking-wide text-[#f2e9df] hover:text-brand-bronze transition-colors relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-0 after:bg-brand-bronze hover:after:w-full after:transition-all after:duration-200"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <a
              href={mainSiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/35 bg-white/10 hover:bg-white/20 px-4 py-2 text-xs font-medium text-white transition-all duration-200"
            >
              <Plane className="w-3.5 h-3.5 text-[#e6c7a8]" aria-hidden="true" />
              <span>Travel &amp; Forex</span>
              <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex items-center gap-1.5 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover px-5 py-2 text-xs font-medium text-white shadow-sm transition-all duration-200 cursor-pointer"
            >
              <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Book Your Stay</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-white/25 bg-black/20 text-white hover:bg-white/15 transition"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Mobile slide-in drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
          />
          <div className="fixed top-0 right-0 bottom-0 w-80 max-w-[85vw] bg-brand-dark text-white shadow-2xl p-6 flex flex-col justify-between overflow-y-auto">
            <div>
              <div className="flex items-center justify-between pb-5 border-b border-white/15">
                <AdhinathLogo />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center text-white hover:bg-white/10 transition"
                >
                  <X className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <nav aria-label="Mobile links" className="mt-6 flex flex-col gap-1">
                {NAV_LINKS.map((item) => (
                  <a
                    key={item.href}
                    href={resolveHref(item.href)}
                    onClick={() => setMobileOpen(false)}
                    className="px-3 py-3 rounded-xl text-base font-medium text-[#f2e9df] hover:bg-white/10 hover:text-brand-bronze transition"
                  >
                    {item.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="pt-6 border-t border-white/15 flex flex-col gap-3">
              <a
                href={mainSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/35 bg-white/10 hover:bg-white/20 px-5 py-3 text-sm font-medium text-white transition"
              >
                <Plane className="w-4 h-4 text-[#e6c7a8]" aria-hidden="true" />
                <span>Travel &amp; Forex</span>
                <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
              </a>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openBooking();
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover px-5 py-3 text-sm font-medium text-white transition cursor-pointer"
              >
                <Calendar className="w-4 h-4" aria-hidden="true" />
                <span>Book Your Stay</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

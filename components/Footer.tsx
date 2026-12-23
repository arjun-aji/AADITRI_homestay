import React from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import type { SiteSettingsDoc } from "@/lib/cms";
import { FOOTER_QUICK_LINKS, SITE_CONFIG } from "@/lib/data";
import { AdhinathLogo } from "./AdhinathLogo";

function InstagramIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

function YoutubeIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3v6Z" />
    </svg>
  );
}

export function Footer({
  settings,
  basePath = "",
}: {
  settings?: SiteSettingsDoc;
  basePath?: string;
} = {}) {
  const resolveHref = (hash: string) => (basePath ? `${basePath}${hash}` : hash);
  const year = new Date().getFullYear();
  const brandName = settings?.brandName ?? SITE_CONFIG.brandName;
  const parentBrand = settings?.parentBrand ?? SITE_CONFIG.parentBrand;
  const phoneDisplay = settings?.phoneDisplay ?? SITE_CONFIG.phoneDisplay;
  const phoneHref = settings?.phoneHref ?? SITE_CONFIG.phoneHref;
  const email = settings?.email ?? SITE_CONFIG.email;
  const location = settings?.location ?? SITE_CONFIG.location;
  const mainSiteUrl = settings?.mainSiteUrl ?? SITE_CONFIG.mainSiteUrl;
  const social = settings?.social ?? SITE_CONFIG.social;

  return (
    <footer
      id="contact"
      className="bg-brand-dark text-[#e9dfd3] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 items-start">
          {/* Logo & parent brand */}
          <div className="md:col-span-4">
            <a href={resolveHref("#home")} aria-label="Back to top">
              <AdhinathLogo size="lg" />
            </a>
            <p className="mt-4 text-xs text-[#cbbba9] leading-relaxed max-w-xs">
              A sister hospitality venture of {parentBrand}, offering
              tranquil stays and local Varkala experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#e6c7a8] mb-4">
              Quick Links
            </h2>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_QUICK_LINKS.map((item) => (
                <li key={item.href}>
                  <a
                    href={resolveHref(item.href)}
                    className="text-[#e3d7c8] hover:text-brand-bronze transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Us */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-[#e6c7a8] mb-4">
              Contact Us
            </h2>
            <ul className="space-y-3 text-sm text-[#e3d7c8]">
              <li>
                <a
                  href={phoneHref}
                  className="inline-flex items-center gap-2.5 hover:text-brand-bronze transition-colors"
                >
                  <Phone
                    className="w-4 h-4 text-brand-bronze shrink-0"
                    aria-hidden="true"
                  />
                  <span>{phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${email}`}
                  className="inline-flex items-center gap-2.5 hover:text-brand-bronze transition-colors"
                >
                  <Mail
                    className="w-4 h-4 text-brand-bronze shrink-0"
                    aria-hidden="true"
                  />
                  <span>{email}</span>
                </a>
              </li>
              <li className="inline-flex items-start gap-2.5">
                <MapPin
                  className="w-4 h-4 text-brand-bronze shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{location}</span>
              </li>
            </ul>
          </div>

          {/* Social links */}
          <div className="md:col-span-2 flex md:justify-end">
            <div className="flex items-center gap-3">
              <a
                href={social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-9 h-9 rounded-full border border-white/20 bg-white/5 hover:bg-brand-bronze hover:border-brand-bronze text-white flex items-center justify-center transition"
              >
                <InstagramIcon />
              </a>
              <a
                href={social.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="w-9 h-9 rounded-full border border-white/20 bg-white/5 hover:bg-brand-bronze hover:border-brand-bronze text-white flex items-center justify-center transition"
              >
                <FacebookIcon />
              </a>
              <a
                href={social.youtube}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="w-9 h-9 rounded-full border border-white/20 bg-white/5 hover:bg-brand-bronze hover:border-brand-bronze text-white flex items-center justify-center transition"
              >
                <YoutubeIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#b8a796]">
          <p>
            © {year} {brandName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p>
              A unit of{" "}
              <a
                href={mainSiteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#e6c7a8] hover:text-brand-bronze underline underline-offset-4 transition"
              >
                {parentBrand}
              </a>
            </p>
            <Link
              href="/admin"
              className="text-[#b8a796]/80 hover:text-brand-bronze transition"
            >
              Admin CMS
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

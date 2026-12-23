"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

interface BackButtonProps {
  fallbackHref?: string;
  label?: string;
  variant?: "hero" | "light";
  className?: string;
}

export function BackButton({
  fallbackHref = "/",
  label = "Back",
  variant = "hero",
  className = "",
}: BackButtonProps) {
  const router = useRouter();

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(fallbackHref);
    }
  };

  const styles =
    variant === "hero"
      ? "border-white/30 bg-white/10 hover:bg-white/20 text-white backdrop-blur-xs"
      : "border-brand-brown/30 bg-white hover:bg-brand-beige text-brand-text shadow-xs";

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label={`Go back (${label})`}
      className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium transition cursor-pointer ${styles} ${className}`}
    >
      <ArrowLeft className="w-3.5 h-3.5" aria-hidden="true" />
      <span>{label}</span>
    </button>
  );
}

function getSmartFallback(pathname: string): string {
  const parts = pathname.split("/").filter(Boolean);
  if (parts[0] === "packages" && parts.length >= 3) {
    return `/packages/${parts[1]}`;
  }
  if (parts[0] === "packages" && parts.length === 2) {
    return "/packages";
  }
  return "/";
}

export function FloatingBackButton() {
  const pathname = usePathname();
  const router = useRouter();

  if (!pathname || pathname === "/") {
    return null;
  }

  const handleBack = () => {
    if (typeof window !== "undefined" && window.history.length > 1) {
      router.back();
    } else {
      router.push(getSmartFallback(pathname));
    }
  };

  return (
    <button
      type="button"
      onClick={handleBack}
      aria-label="Go back to previous page"
      className={`fixed bottom-5 ${
        process.env.NODE_ENV === "development" ? "left-[72px]" : "left-5"
      } z-30 inline-flex items-center gap-2 rounded-full bg-brand-dark/95 hover:bg-brand-brown text-white px-4 py-3 text-xs font-semibold tracking-wide shadow-xl border border-white/20 backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer`}
    >
      <ArrowLeft className="w-4 h-4 text-[#e6c7a8]" aria-hidden="true" />
      <span>Back</span>
    </button>
  );
}

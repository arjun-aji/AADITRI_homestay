"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const LOGO_URL =
  "https://pub-965e6b311061481db0d1ce079bffc996.r2.dev/images/aaditri-logo.png";

/**
 * Full-screen brand preloader displayed on initial load for public pages.
 */
export function Preloader() {
  const pathname = usePathname();
  const isAdminRoute = pathname?.startsWith("/admin") ?? false;
  const shouldReduceMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    if (isAdminRoute) {
      setIsVisible(false);
      return;
    }

    const minDelay = shouldReduceMotion ? 150 : 1000;
    const maxTimeout = shouldReduceMotion ? 400 : 2200;
    const startedAt = Date.now();
    let hideTimer: ReturnType<typeof setTimeout> | undefined;

    const scheduleDismiss = () => {
      const elapsed = Date.now() - startedAt;
      const remaining = Math.max(0, minDelay - elapsed);
      hideTimer = setTimeout(() => {
        setIsVisible(false);
      }, remaining);
    };

    const maxTimer = setTimeout(() => {
      setIsVisible(false);
    }, maxTimeout);

    if (document.readyState === "complete") {
      scheduleDismiss();
    } else {
      window.addEventListener("load", scheduleDismiss, { once: true });
    }

    return () => {
      window.removeEventListener("load", scheduleDismiss);
      if (hideTimer) clearTimeout(hideTimer);
      clearTimeout(maxTimer);
    };
  }, [isAdminRoute, shouldReduceMotion]);

  if (isAdminRoute) {
    return null;
  }

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          key="site-preloader"
          role="status"
          aria-live="polite"
          aria-label="Loading Aaditri Villa Inn"
          initial={{ opacity: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0, transition: { duration: 0.2 } }
              : {
                  opacity: 0,
                  y: -12,
                  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] },
                }
          }
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center px-6 text-center select-none"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, #4a3427 0%, #3b2a20 52%, #241913 100%)",
          }}
        >
          {/* Subtle decorative hairline frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 sm:inset-8 rounded-[24px] border border-brand-bronze/20"
          />

          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex flex-col items-center"
          >
            <div className="mb-5">
              <Image
                src={LOGO_URL}
                alt="Aaditri Villa Inn – Varkala"
                width={1774}
                height={887}
                priority
                className="h-20 sm:h-24 w-auto object-contain drop-shadow-[0_8px_24px_rgba(0,0,0,0.45)]"
              />
            </div>

            <div className="flex items-center gap-3 mb-2">
              <span className="h-px w-7 bg-brand-bronze/60" />
              <span className="text-[11px] font-medium uppercase tracking-[0.34em] text-brand-bronze">
                Varkala &bull; Kerala
              </span>
              <span className="h-px w-7 bg-brand-bronze/60" />
            </div>

            <p className="font-serif text-lg sm:text-xl tracking-wide text-brand-cream/90">
              A Refined Coastal Sanctuary
            </p>

            {/* Sleek bronze loading bar */}
            <div className="mt-7 w-44 sm:w-52 h-[2px] rounded-full bg-white/15 overflow-hidden">
              <motion.div
                initial={shouldReduceMotion ? { scaleX: 1 } : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{
                  duration: shouldReduceMotion ? 0.15 : 1.0,
                  ease: [0.22, 1, 0.36, 1],
                }}
                style={{ transformOrigin: "left center" }}
                className="h-full w-full rounded-full bg-gradient-to-r from-brand-bronze via-[#e2b686] to-brand-bronze"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

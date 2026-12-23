"use client";

import React from "react";
import { ArrowRight, CalendarCheck, Headphones, ShieldCheck } from "lucide-react";
import { PLAN_STAY_FEATURES } from "@/lib/data";
import { useHomestayModals } from "./HomestayModalsContext";
import { MotionReveal } from "./MotionReveal";

function PlanFeatureIcon({
  icon,
}: {
  icon: (typeof PLAN_STAY_FEATURES)[number]["icon"];
}) {
  const cls = "w-5 h-5 text-brand-bronze shrink-0";
  switch (icon) {
    case "booking":
      return <CalendarCheck className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case "support":
      return <Headphones className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case "shield":
      return <ShieldCheck className={cls} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function PlanStayBar() {
  const { openBooking } = useHomestayModals();

  return (
    <section
      aria-label="Plan your stay"
      className="relative z-20 bg-brand-cream pb-12 sm:pb-14"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="-mt-12 sm:-mt-14 bg-white rounded-[20px] border border-brand-border shadow-card px-6 py-6 sm:px-8 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            {/* Left */}
            <div className="lg:max-w-xs">
              <h2 className="font-serif text-2xl sm:text-[26px] font-medium text-brand-text leading-snug">
                Plan Your Stay in Varkala
              </h2>
              <p className="mt-1 text-xs sm:text-[13px] text-brand-muted leading-relaxed">
                Comfortable rooms, great location and warm hospitality await
                you.
              </p>
            </div>

            {/* Middle 3 features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-0 sm:divide-x divide-brand-border flex-1 lg:px-4">
              {PLAN_STAY_FEATURES.map((feat) => (
                <div
                  key={feat.id}
                  className="flex items-center gap-3 sm:px-4 first:sm:pl-0"
                >
                  <div className="w-9 h-9 rounded-full bg-brand-beige flex items-center justify-center shrink-0">
                    <PlanFeatureIcon icon={feat.icon} />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-brand-text">
                      {feat.title}
                    </p>
                    <p className="text-[11px] text-brand-muted">
                      {feat.subtitle}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Right CTA */}
            <div className="shrink-0">
              <button
                type="button"
                onClick={() => openBooking()}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-brand-brown hover:bg-brand-dark text-white text-xs sm:text-sm font-medium px-6 py-3 shadow-sm transition-all duration-200 cursor-pointer"
              >
                <span>Book Your Stay</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

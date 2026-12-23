import React from "react";
import {
  BedDouble,
  CarFront,
  Headphones,
  Snowflake,
  Utensils,
  Wifi,
} from "lucide-react";
import { FACILITIES, FacilityItem } from "@/lib/data";
import { MotionReveal } from "./MotionReveal";

function FacilityIcon({ icon }: { icon: FacilityItem["icon"] }) {
  const cls = "w-6 h-6 text-brand-brown";
  switch (icon) {
    case "beds":
      return <BedDouble className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case "wifi":
      return <Wifi className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case "ac":
      return <Snowflake className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case "dining":
      return <Utensils className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case "parking":
      return <CarFront className={cls} strokeWidth={1.5} aria-hidden="true" />;
    case "support":
      return <Headphones className={cls} strokeWidth={1.5} aria-hidden="true" />;
  }
}

export function Facilities() {
  return (
    <section
      id="amenities"
      aria-labelledby="amenities-heading"
      className="bg-brand-beige/45 py-16 sm:py-20 border-t border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="mb-10 sm:mb-12">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-brand-bronze">
              FACILITIES &amp; AMENITIES
            </p>
            <h2
              id="amenities-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-brand-text leading-tight mt-2"
            >
              Thoughtful Facilities for a Comfortable Stay
            </h2>
          </div>
        </MotionReveal>

        <MotionReveal delay={0.08}>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y lg:divide-y-0 lg:divide-x divide-brand-border bg-brand-cream/70 rounded-[20px] border border-brand-border">
            {FACILITIES.map((item, idx) => (
              <div
                key={item.id}
                className={`py-7 px-4 flex flex-col items-center text-center gap-2.5 ${
                  idx % 2 === 1 ? "border-l lg:border-l-0 border-brand-border" : ""
                }`}
              >
                <div className="w-11 h-11 rounded-full bg-brand-beige flex items-center justify-center mb-1">
                  <FacilityIcon icon={item.icon} />
                </div>
                <h3 className="font-sans text-[13.5px] font-semibold text-brand-text">
                  {item.title}
                </h3>
                <p className="text-xs text-brand-muted leading-snug">
                  {item.subtitle}
                </p>
              </div>
            ))}
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}

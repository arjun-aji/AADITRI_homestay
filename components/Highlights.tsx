import React from "react";
import {
  BedDouble,
  CarFront,
  MapPin,
  Snowflake,
  Utensils,
  Wifi,
} from "lucide-react";
import { HIGHLIGHTS, HighlightItem } from "@/lib/data";
import { MotionReveal } from "./MotionReveal";

function HighlightIcon({ icon }: { icon: HighlightItem["icon"] }) {
  const cls = "w-5 h-5 text-brand-bronze";
  switch (icon) {
    case "location":
      return <MapPin className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case "bed":
      return <BedDouble className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case "wifi":
      return <Wifi className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case "ac":
      return <Snowflake className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case "breakfast":
      return <Utensils className={cls} strokeWidth={1.6} aria-hidden="true" />;
    case "parking":
      return <CarFront className={cls} strokeWidth={1.6} aria-hidden="true" />;
  }
}

export function Highlights() {
  return (
    <section
      aria-label="Homestay highlights"
      className="bg-brand-cream border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <MotionReveal>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 divide-y lg:divide-y-0 lg:divide-x divide-brand-border">
            {HIGHLIGHTS.map((item, idx) => (
              <div
                key={item.id}
                className={`py-6 px-3 sm:px-4 flex flex-col items-center text-center gap-2 ${
                  idx % 2 === 1 ? "border-l lg:border-l-0 border-brand-border" : ""
                }`}
              >
                <div className="w-10 h-10 rounded-full bg-brand-beige/80 flex items-center justify-center mb-0.5">
                  <HighlightIcon icon={item.icon} />
                </div>
                <h2 className="font-sans text-[13px] font-semibold text-brand-text tracking-tight">
                  {item.title}
                </h2>
                <p className="text-[11.5px] text-brand-muted leading-snug">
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

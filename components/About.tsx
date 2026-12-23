import React from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { IMAGES } from "@/lib/data";
import { MotionReveal } from "./MotionReveal";

export function About({
  images,
}: {
  images?: Array<{ src: string; alt: string }>;
} = {}) {
  const firstImg = images?.[0] ?? IMAGES.about1;
  const secondImg = images?.[1] ?? IMAGES.about2;
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative bg-brand-cream py-16 sm:py-20 lg:py-24 overflow-hidden"
    >
      {/* Subtle palm-leaf shadow decoration at top right */}
      <svg
        aria-hidden="true"
        viewBox="0 0 320 260"
        fill="none"
        className="pointer-events-none select-none absolute -top-4 -right-6 w-64 sm:w-80 text-brand-brown opacity-[0.07]"
      >
        <path
          d="M310 10C255 35 215 72 180 120M310 10C245 12 195 22 145 55M310 10C280 58 265 110 262 175M310 10C225 50 175 100 125 168M310 10C260 80 225 142 208 215M310 10C205 28 145 62 95 112"
          stroke="currentColor"
          strokeWidth="12"
          strokeLinecap="round"
        />
      </svg>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left: Two rounded photos side by side */}
          <MotionReveal className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              <div className="relative aspect-[4/3.6] rounded-[20px] overflow-hidden shadow-soft border border-brand-border">
                <Image
                  src={firstImg.src}
                  alt={firstImg.alt}
                  fill
                  sizes="(max-width: 1024px) 48vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
              <div className="relative aspect-[4/3.6] rounded-[20px] overflow-hidden shadow-soft border border-brand-border">
                <Image
                  src={secondImg.src}
                  alt={secondImg.alt}
                  fill
                  sizes="(max-width: 1024px) 48vw, 25vw"
                  className="object-cover hover:scale-105 transition-transform duration-700"
                />
              </div>
            </div>
          </MotionReveal>

          {/* Right: Copy */}
          <MotionReveal delay={0.12} className="lg:col-span-6 lg:pl-4">
            <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-brand-bronze">
              ABOUT OUR HOMESTAY
            </p>
            <h2
              id="about-heading"
              className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-medium text-brand-text leading-[1.12] mt-2.5"
            >
              Discover a Refined
              <span className="block">Stay in Varkala</span>
            </h2>
            <p className="mt-4 text-sm sm:text-[15.5px] text-brand-muted leading-relaxed max-w-xl">
              A warm and welcoming homestay by Aaditri Villa Inn (Sree Adhinath
              Group LLP), blending modern comfort with the serene charm of
              Varkala. Enjoy a peaceful stay with personalized hospitality and
              all essential comforts.
            </p>

            <div className="mt-7">
              <a
                href="#amenities"
                className="inline-flex items-center gap-2 rounded-full border border-brand-brown/35 bg-transparent hover:bg-brand-brown hover:text-white hover:border-brand-brown text-brand-text text-xs sm:text-sm font-medium px-6 py-2.5 transition-all duration-200"
              >
                <span>Know More About Us</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </a>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}

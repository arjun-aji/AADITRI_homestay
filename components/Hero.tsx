"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { ArrowRight, Play } from "lucide-react";
import { IMAGES } from "@/lib/data";
import { useHomestayModals } from "./HomestayModalsContext";

const DEFAULT_HERO_SLIDES = [IMAGES.hero1, IMAGES.hero2];

export function Hero({
  slides,
}: {
  slides?: Array<{ src: string; alt: string }>;
} = {}) {
  const heroSlides = slides && slides.length > 0 ? slides : DEFAULT_HERO_SLIDES;
  const [activeSlide, setActiveSlide] = useState(0);
  const { openBooking, openVideo } = useHomestayModals();

  useEffect(() => {
    const timer = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [heroSlides.length]);

  return (
    <section
      id="home"
      aria-label="Welcome to Aaditri Villa Inn Varkala"
      className="relative min-h-[76vh] lg:min-h-[82vh] flex items-center overflow-hidden bg-brand-dark"
    >
      {/* Background auto-rotating slider */}
      {heroSlides.map((slide, index) => (
        <div
          key={`${slide.src}-${index}`}
          className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
            index === activeSlide ? "opacity-100" : "opacity-0 pointer-events-none"
          }`}
        >
          <Image
            src={slide.src}
            alt={slide.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      ))}

      {/* Dark brown directional overlay for text legibility */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#1f140d]/92 via-[#3b2a20]/72 to-[#3b2a20]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#1f140d]/55 via-transparent to-[#1f140d]/35"
      />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-28 pb-16 sm:pt-32 sm:pb-20">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-4">
            <span className="text-[11px] sm:text-xs font-medium tracking-[0.24em] uppercase text-[#e7cbb0]">
              A PREMIUM HOMESTAY IN VARKALA
            </span>
            <span
              aria-hidden="true"
              className="hidden sm:block h-px w-16 bg-[#e7cbb0]/55"
            />
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[64px] font-medium text-white leading-[1.05] tracking-[-0.01em] mt-4">
            Aaditri Villa Inn
            <span className="block">Varkala</span>
          </h1>

          <p className="mt-5 text-sm sm:text-base lg:text-[17px] text-[#efe5d9] leading-relaxed max-w-lg">
            A peaceful stay in the heart of Varkala, with modern comforts, warm
            hospitality and easy access to the beach.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-5">
            <button
              type="button"
              onClick={() => openBooking()}
              className="inline-flex items-center gap-2 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover text-white text-sm font-medium px-6 py-3 shadow-soft transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
            >
              <span>Book Your Stay</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={openVideo}
              className="group inline-flex items-center gap-3 text-sm font-medium text-white hover:text-[#e7cbb0] transition cursor-pointer"
            >
              <span className="w-10 h-10 rounded-full border border-white/50 bg-white/10 group-hover:bg-brand-bronze group-hover:border-brand-bronze flex items-center justify-center transition-all duration-200">
                <Play
                  className="w-4 h-4 fill-current ml-0.5"
                  aria-hidden="true"
                />
              </span>
              <span>Watch Video</span>
            </button>
          </div>
        </div>
      </div>

      {/* Slider dots at bottom right */}
      <div
        className="absolute bottom-6 right-5 sm:right-10 z-10 flex items-center gap-2.5"
        role="group"
        aria-label="Hero image slides"
      >
        {heroSlides.map((slide, idx) => (
          <button
            key={`${slide.src}-${idx}`}
            type="button"
            onClick={() => setActiveSlide(idx)}
            aria-label={`Show hero image ${idx + 1}`}
            aria-pressed={idx === activeSlide}
            className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
              idx === activeSlide
                ? "w-6 bg-brand-bronze"
                : "w-2 bg-white/55 hover:bg-white/85"
            }`}
          />
        ))}
      </div>
    </section>
  );
}

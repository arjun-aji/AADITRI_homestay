"use client";

import React from "react";
import Image from "next/image";
import { Play } from "lucide-react";
import { IMAGES } from "@/lib/data";
import { useHomestayModals } from "./HomestayModalsContext";
import { MotionReveal } from "./MotionReveal";

export function ExperienceBanner({
  bannerImage = IMAGES.bannerPool,
}: {
  bannerImage?: { src: string; alt: string };
} = {}) {
  const { openVideo } = useHomestayModals();

  return (
    <section
      aria-label="Experience Aaditri Villa Inn"
      className="relative h-[340px] sm:h-[390px] lg:h-[430px] flex items-center justify-center overflow-hidden bg-brand-dark"
    >
      <Image
        src={bannerImage.src}
        alt={bannerImage.alt}
        fill
        sizes="100vw"
        className="object-cover object-center"
      />

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#231710]/65 via-[#2c1d14]/55 to-[#231710]/75"
      />

      <MotionReveal className="relative z-10 text-center px-4 pb-10 sm:pb-12">
        <p className="text-[11px] sm:text-xs font-medium tracking-[0.26em] uppercase text-[#e7cbb0]">
          AADITRI VILLA INN
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl font-medium text-white mt-2.5">
          Experience the Stay
        </h2>

        <div className="mt-6 flex justify-center">
          <button
            type="button"
            onClick={openVideo}
            aria-label="Play homestay experience video"
            className="group relative w-16 h-16 rounded-full bg-white text-brand-dark hover:bg-brand-bronze hover:text-white flex items-center justify-center shadow-2xl transition-all duration-300 hover:scale-105 cursor-pointer"
          >
            <span
              aria-hidden="true"
              className="absolute -inset-2 rounded-full border border-white/40 group-hover:border-brand-bronze/60 transition"
            />
            <Play className="w-6 h-6 fill-current ml-1" aria-hidden="true" />
          </button>
        </div>
      </MotionReveal>
    </section>
  );
}

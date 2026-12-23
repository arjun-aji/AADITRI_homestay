"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, X } from "lucide-react";

export interface GalleryImage {
  src: string;
  alt: string;
}

export function PackageAboutSlider({ images }: { images: GalleryImage[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, watchDrag: true });
  const [selectedIndex, setSelectedIndex] = useState(0);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    onSelect();
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="space-y-3">
      <div className="relative">
        <div
          ref={emblaRef}
          className="overflow-hidden rounded-[20px] border border-brand-border shadow-soft touch-pan-y select-none cursor-grab active:cursor-grabbing"
        >
          <div className="flex">
            {images.map((img, idx) => (
              <div
                key={`${img.src}-${idx}`}
                className="flex-[0_0_100%] min-w-0 relative aspect-[16/10]"
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 48vw"
                  className="object-cover pointer-events-none"
                />
              </div>
            ))}
          </div>
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => emblaApi?.scrollPrev()}
              aria-label="Previous photo"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-brand-dark shadow-md flex items-center justify-center transition cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => emblaApi?.scrollNext()}
              aria-label="Next photo"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-white/90 hover:bg-white text-brand-dark shadow-md flex items-center justify-center transition cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {images.length > 1 && (
        <div className="grid grid-cols-4 gap-2.5">
          {images.slice(0, 4).map((img, idx) => (
            <button
              key={`thumb-${img.src}-${idx}`}
              type="button"
              onClick={() => emblaApi?.scrollTo(idx)}
              aria-label={`View photo ${idx + 1}`}
              className={`relative aspect-[16/10] rounded-xl overflow-hidden border transition cursor-pointer ${
                selectedIndex === idx
                  ? "border-brand-bronze ring-2 ring-brand-bronze/50"
                  : "border-brand-border opacity-80 hover:opacity-100"
              }`}
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="160px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function PackageGalleryCarousel({ images }: { images: GalleryImage[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: images.length > 4,
    align: "start",
    watchDrag: true,
  });
  const [lightboxImg, setLightboxImg] = useState<GalleryImage | null>(null);

  useEffect(() => {
    if (!lightboxImg) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxImg(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxImg]);

  return (
    <>
      <div className="flex items-center justify-between gap-4 mb-6">
        <h2 className="font-serif text-3xl sm:text-4xl font-medium text-brand-text">
          Gallery
        </h2>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => emblaApi?.scrollPrev()}
            aria-label="Scroll gallery left"
            className="w-9 h-9 rounded-full border border-brand-brown/25 bg-white hover:bg-brand-dark hover:text-white hover:border-brand-dark text-brand-text flex items-center justify-center transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => emblaApi?.scrollNext()}
            aria-label="Scroll gallery right"
            className="w-9 h-9 rounded-full border border-brand-brown/25 bg-white hover:bg-brand-dark hover:text-white hover:border-brand-dark text-brand-text flex items-center justify-center transition cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      <div
        ref={emblaRef}
        className="overflow-hidden touch-pan-y select-none cursor-grab active:cursor-grabbing"
      >
        <div className="flex gap-4">
          {images.map((img, idx) => (
            <button
              key={`gal-${img.src}-${idx}`}
              type="button"
              onClick={() => setLightboxImg(img)}
              className="group flex-[0_0_78%] sm:flex-[0_0_46%] lg:flex-[0_0_23.8%] min-w-0 relative aspect-[16/10] rounded-[18px] overflow-hidden border border-brand-border shadow-soft cursor-pointer"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes="(max-width: 640px) 78vw, (max-width: 1024px) 46vw, 24vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </button>
          ))}
        </div>
      </div>

      {lightboxImg && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
        >
          <div
            className="fixed inset-0 bg-black/80 backdrop-blur-xs"
            onClick={() => setLightboxImg(null)}
          />
          <div className="relative z-10 max-w-4xl w-full aspect-[16/10] rounded-[20px] overflow-hidden border border-white/15 bg-black shadow-2xl">
            <Image
              src={lightboxImg.src}
              alt={lightboxImg.alt}
              fill
              sizes="(max-width: 1024px) 100vw, 896px"
              className="object-contain"
            />
            <button
              type="button"
              onClick={() => setLightboxImg(null)}
              aria-label="Close image preview"
              className="absolute top-3 right-3 w-9 h-9 rounded-full bg-brand-dark/85 text-white flex items-center justify-center hover:bg-brand-bronze transition cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}

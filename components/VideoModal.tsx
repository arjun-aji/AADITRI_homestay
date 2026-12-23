"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { Pause, Play, X } from "lucide-react";
import { IMAGES } from "@/lib/data";

interface VideoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const TOUR_SCENES = [
  {
    src: IMAGES.hero1.src,
    alt: IMAGES.hero1.alt,
    caption: "Sunlit suites opening onto palm-fringed balconies",
  },
  {
    src: IMAGES.about1.src,
    alt: IMAGES.about1.alt,
    caption: "Traditional Kerala veranda & peaceful morning seating",
  },
  {
    src: IMAGES.roomDuplex.src,
    alt: IMAGES.roomDuplex.alt,
    caption: "Spacious two-level Duplex Rooms crafted for families",
  },
  {
    src: IMAGES.bannerPool.src,
    alt: IMAGES.bannerPool.alt,
    caption: "Tranquil evening courtyard & warm lantern ambiance",
  },
  {
    src: IMAGES.pkgVarkala.src,
    alt: IMAGES.pkgVarkala.alt,
    caption: "Minutes from Varkala Cliff, beaches, and coastal cafés",
  },
];

export function VideoModal({ isOpen, onClose }: VideoModalProps) {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    if (!isOpen) return;
    setSceneIndex(0);
    setPlaying(true);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen || !playing) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % TOUR_SCENES.length);
    }, 3500);
    return () => window.clearInterval(timer);
  }, [isOpen, playing]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="video-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/80 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-4xl bg-brand-dark rounded-[24px] border border-white/15 shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 text-white">
          <div>
            <p className="text-[10px] tracking-[0.22em] uppercase text-[#e6c7a8]">
              VIRTUAL HOMESTAY TOUR
            </p>
            <h2 id="video-modal-title" className="font-serif text-xl sm:text-2xl">
              Aaditri Villa Inn – Varkala
            </h2>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close video tour"
            className="w-9 h-9 rounded-full border border-white/25 hover:bg-white/15 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        {/* Visual tour showcase (replace with <video> tag when MP4 tour reel is added) */}
        <div className="relative aspect-video bg-black overflow-hidden">
          {TOUR_SCENES.map((scene, idx) => (
            <div
              key={scene.src}
              className={`absolute inset-0 transition-opacity duration-1000 ${
                idx === sceneIndex
                  ? "opacity-100"
                  : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src={scene.src}
                alt={scene.alt}
                fill
                sizes="(max-width: 1024px) 100vw, 896px"
                className={`object-cover transition-transform duration-[4000ms] ease-out ${
                  idx === sceneIndex && playing ? "scale-105" : "scale-100"
                }`}
              />
            </div>
          ))}

          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/20"
          />

          <div className="absolute bottom-4 inset-x-4 sm:inset-x-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                aria-label={playing ? "Pause tour" : "Play tour"}
                className="w-10 h-10 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover text-white flex items-center justify-center shrink-0 transition cursor-pointer"
              >
                {playing ? (
                  <Pause className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Play className="w-4 h-4 ml-0.5" aria-hidden="true" />
                )}
              </button>
              <p className="text-xs sm:text-sm text-white font-medium">
                {TOUR_SCENES[sceneIndex].caption}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              {TOUR_SCENES.map((scene, idx) => (
                <button
                  key={scene.src}
                  type="button"
                  onClick={() => setSceneIndex(idx)}
                  aria-label={`Jump to scene ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all cursor-pointer ${
                    idx === sceneIndex
                      ? "w-7 bg-brand-bronze"
                      : "w-2.5 bg-white/45 hover:bg-white/75"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

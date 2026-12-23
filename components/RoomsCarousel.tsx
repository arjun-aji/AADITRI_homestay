"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowLeft,
  ArrowRight,
  BedDouble,
  Calendar,
  Check,
  Eye,
  Maximize2,
  Snowflake,
  Users,
  UsersRound,
  Utensils,
  X,
} from "lucide-react";
import { ROOMS, Room, RoomAmenity } from "@/lib/data";
import { useHomestayModals } from "./HomestayModalsContext";
import { MotionReveal } from "./MotionReveal";

function RoomAmenityIcon({ icon }: { icon: RoomAmenity["icon"] }) {
  const cls = "w-3.5 h-3.5 sm:w-4 sm:h-4 text-brand-bronze shrink-0";
  switch (icon) {
    case "guests":
      return <Maximize2 className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "bed":
      return <BedDouble className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "occupancy":
      return <UsersRound className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "view":
      return <Eye className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "ac":
      return <Snowflake className={cls} strokeWidth={1.7} aria-hidden="true" />;
    case "breakfast":
      return <Utensils className={cls} strokeWidth={1.7} aria-hidden="true" />;
  }
}

export function RoomsCarousel({
  rooms = ROOMS,
}: {
  rooms?: Room[];
} = {}) {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    watchDrag: true,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [detailRoom, setDetailRoom] = useState<Room | null>(null);
  const lastWheelAt = useRef(0);
  const { openBooking } = useHomestayModals();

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

  useEffect(() => {
    if (!detailRoom) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDetailRoom(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [detailRoom]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollPrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollNext();
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY) && Math.abs(e.deltaX) > 28) {
      const now = Date.now();
      if (now - lastWheelAt.current < 450) return;
      lastWheelAt.current = now;
      if (e.deltaX > 0) scrollNext();
      else scrollPrev();
    }
  };

  return (
    <section
      id="rooms"
      aria-labelledby="rooms-heading"
      className="bg-brand-beige/65 scroll-mt-20 py-10 sm:py-16 lg:py-20 border-y border-brand-border/70"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <MotionReveal>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5 sm:mb-9">
            <div>
              <p className="text-[11px] sm:text-xs font-semibold tracking-[0.22em] uppercase text-brand-bronze">
                OUR ROOM COLLECTION
              </p>
              <h2
                id="rooms-heading"
                className="font-serif text-2xl sm:text-4xl lg:text-[42px] font-medium text-brand-text leading-tight mt-1 sm:mt-2"
              >
                Rooms &amp; Stays in Varkala
              </h2>
            </div>

            <div className="hidden sm:flex items-center gap-2.5">
              <button
                type="button"
                onClick={scrollPrev}
                aria-label="Previous room"
                className="w-10 h-10 rounded-full border border-brand-brown/25 bg-white/80 hover:bg-brand-dark hover:text-white hover:border-brand-dark text-brand-text flex items-center justify-center transition cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={scrollNext}
                aria-label="Next room"
                className="w-10 h-10 rounded-full border border-brand-brown/25 bg-white/80 hover:bg-brand-dark hover:text-white hover:border-brand-dark text-brand-text flex items-center justify-center transition cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </MotionReveal>

        {/* Carousel wrapper with side arrows on all screen sizes */}
        <div
          className="relative px-2 sm:px-3 xl:px-0"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onWheel={handleWheel}
          role="region"
          aria-roledescription="carousel"
          aria-label="Rooms showcase"
        >
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous room slide"
            className="flex absolute -left-2 sm:-left-3 xl:-left-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 xl:w-10 xl:h-10 rounded-full bg-brand-dark/85 hover:bg-brand-dark text-white border border-white/25 items-center justify-center shadow-lg backdrop-blur-xs transition cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next room slide"
            className="flex absolute -right-2 sm:-right-3 xl:-right-5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 xl:w-10 xl:h-10 rounded-full bg-brand-dark/85 hover:bg-brand-dark text-white border border-white/25 items-center justify-center shadow-lg backdrop-blur-xs transition cursor-pointer"
          >
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <div
            ref={emblaRef}
            className="overflow-hidden rounded-[22px] sm:rounded-[24px] touch-pan-y select-none cursor-grab active:cursor-grabbing"
          >
            <div className="flex">
              {rooms.map((room) => (
                <div
                  key={room.id}
                  className="flex-[0_0_100%] min-w-0 px-0.5"
                >
                  <article className="bg-white rounded-[22px] sm:rounded-[24px] border border-brand-border shadow-card overflow-hidden grid grid-cols-1 lg:grid-cols-12">
                    {/* Left content on desktop, below image on mobile */}
                    <div className="order-2 lg:order-1 lg:col-span-6 p-4 sm:p-8 lg:p-11 flex flex-col justify-between">
                      <div>
                        <p className="text-xs sm:text-sm text-brand-muted">
                          From{" "}
                          <span className="font-serif text-xl sm:text-[26px] font-semibold text-brand-text mx-0.5">
                            {room.priceFormatted}
                          </span>{" "}
                          / Night
                        </p>

                        <h3 className="font-serif text-2xl sm:text-[34px] font-medium text-brand-text mt-1 sm:mt-2 leading-tight">
                          {room.name}
                        </h3>

                        <p className="mt-1.5 sm:mt-2.5 text-xs sm:text-sm text-brand-muted leading-relaxed max-w-md line-clamp-2 lg:line-clamp-none">
                          {room.description}
                        </p>

                        {/* 2-column amenity list */}
                        <ul className="mt-3.5 sm:mt-6 grid grid-cols-2 gap-x-2.5 gap-y-2 sm:gap-x-5 sm:gap-y-3.5">
                          {room.amenities.map((amenity) => (
                            <li
                              key={amenity.label}
                              className="flex items-center gap-1.5 sm:gap-2.5 text-[9.5px] sm:text-[11px] font-semibold tracking-[0.04em] sm:tracking-[0.07em] text-brand-text uppercase"
                            >
                              <RoomAmenityIcon icon={amenity.icon} />
                              <span className="truncate">{amenity.label}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-4 pt-3.5 sm:mt-8 sm:pt-5 border-t border-brand-border/70 grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3.5">
                        <button
                          type="button"
                          onClick={() => openBooking({ room: room.name })}
                          className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full bg-brand-brown hover:bg-brand-dark text-white text-[10.5px] sm:text-xs font-semibold tracking-[0.06em] sm:tracking-[0.08em] uppercase px-3 py-2.5 sm:px-6 sm:py-3 shadow-sm transition cursor-pointer"
                        >
                          <Calendar className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>BOOK NOW</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setDetailRoom(room)}
                          className="inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full border border-brand-brown/35 hover:border-brand-brown hover:bg-brand-beige/60 text-brand-text text-[10.5px] sm:text-xs font-semibold tracking-[0.06em] sm:tracking-[0.08em] uppercase px-3 py-2.5 sm:px-6 sm:py-3 transition cursor-pointer"
                        >
                          <span>VIEW ROOM</span>
                          <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    {/* Right image on desktop, top image on mobile */}
                    <div className="order-1 lg:order-2 lg:col-span-6 p-2.5 pb-0 sm:p-4 sm:pb-0 lg:p-4 lg:pl-0">
                      <div className="relative h-44 sm:h-64 lg:h-full lg:min-h-[380px] rounded-[16px] sm:rounded-[18px] overflow-hidden">
                        <Image
                          src={room.image.src}
                          alt={room.image.alt}
                          fill
                          sizes="(max-width: 1024px) 100vw, 48vw"
                          className="object-cover pointer-events-none"
                        />
                      </div>
                    </div>
                  </article>
                </div>
              ))}
            </div>
          </div>

          {/* Pagination dots */}
          <div
            className="mt-5 sm:mt-7 flex items-center justify-center gap-2"
            role="tablist"
            aria-label="Room slides"
          >
            {rooms.map((room, idx) => (
              <button
                key={room.id}
                type="button"
                role="tab"
                aria-selected={idx === selectedIndex}
                aria-label={`Select ${room.name}`}
                onClick={() => emblaApi?.scrollTo(idx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === selectedIndex
                    ? "w-7 bg-brand-brown"
                    : "w-2.5 bg-brand-brown/25 hover:bg-brand-brown/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Room Detail Modal */}
      {detailRoom && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="room-detail-title"
        >
          <div
            className="fixed inset-0 bg-black/65 backdrop-blur-xs"
            onClick={() => setDetailRoom(null)}
          />
          <div className="relative z-10 w-full max-w-2xl bg-brand-cream rounded-[24px] border border-brand-border shadow-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="relative h-56 sm:h-64 shrink-0">
              <Image
                src={detailRoom.image.src}
                alt={detailRoom.image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 672px"
                className="object-cover"
              />
              <button
                type="button"
                onClick={() => setDetailRoom(null)}
                aria-label="Close room details"
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-brand-dark/80 hover:bg-brand-dark text-white flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-8 overflow-y-auto">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3
                  id="room-detail-title"
                  className="font-serif text-3xl font-medium text-brand-text"
                >
                  {detailRoom.name}
                </h3>
                <p className="text-sm text-brand-muted">
                  From{" "}
                  <span className="font-serif text-2xl font-semibold text-brand-brown">
                    {detailRoom.priceFormatted}
                  </span>{" "}
                  / Night
                </p>
              </div>

              <p className="mt-3 text-sm text-brand-muted leading-relaxed">
                {detailRoom.description}
              </p>

              <div className="mt-5">
                <h4 className="text-xs font-semibold tracking-[0.18em] uppercase text-brand-bronze mb-3">
                  Room Highlights
                </h4>
                <ul className="space-y-2">
                  {detailRoom.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-brand-text"
                    >
                      <Check
                        className="w-4 h-4 text-brand-bronze shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-5 border-t border-brand-border flex flex-wrap items-center justify-between gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs text-brand-muted">
                  <Users className="w-4 h-4 text-brand-bronze" aria-hidden="true" />
                  Personalized hospitality &amp; flexible check-in support
                </span>
                <button
                  type="button"
                  onClick={() => {
                    const roomName = detailRoom.name;
                    setDetailRoom(null);
                    openBooking({ room: roomName });
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover text-white text-xs font-semibold tracking-[0.06em] uppercase px-6 py-3 transition cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Book {detailRoom.name}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

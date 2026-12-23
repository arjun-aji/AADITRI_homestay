"use client";

import React, { createContext, useCallback, useContext, useState } from "react";
import { ROOMS, Room, SITE_CONFIG } from "@/lib/data";
import { BookingModal } from "./BookingModal";
import { VideoModal } from "./VideoModal";

export interface BookingPrefill {
  room?: string;
  message?: string;
}

interface HomestayModalsContextValue {
  openBooking: (prefill?: BookingPrefill) => void;
  openVideo: () => void;
}

const HomestayModalsContext = createContext<HomestayModalsContextValue | null>(
  null
);

export function useHomestayModals() {
  const ctx = useContext(HomestayModalsContext);
  if (!ctx) {
    throw new Error(
      "useHomestayModals must be used inside HomestayModalsProvider"
    );
  }
  return ctx;
}

interface HomestayModalsProviderProps {
  children: React.ReactNode;
  rooms?: Room[];
  whatsappNumber?: string;
  shortName?: string;
}

export function HomestayModalsProvider({
  children,
  rooms = ROOMS,
  whatsappNumber = SITE_CONFIG.whatsappNumber,
  shortName = SITE_CONFIG.shortName,
}: HomestayModalsProviderProps) {
  const [bookingOpen, setBookingOpen] = useState(false);
  const [bookingPrefill, setBookingPrefill] = useState<BookingPrefill>({});
  const [videoOpen, setVideoOpen] = useState(false);

  const openBooking = useCallback((prefill?: BookingPrefill) => {
    setBookingPrefill(prefill ?? {});
    setBookingOpen(true);
  }, []);

  const openVideo = useCallback(() => {
    setVideoOpen(true);
  }, []);

  return (
    <HomestayModalsContext.Provider value={{ openBooking, openVideo }}>
      {children}
      <BookingModal
        isOpen={bookingOpen}
        onClose={() => setBookingOpen(false)}
        initialRoom={bookingPrefill.room}
        initialMessage={bookingPrefill.message}
        rooms={rooms}
        whatsappNumber={whatsappNumber}
        shortName={shortName}
      />
      <VideoModal isOpen={videoOpen} onClose={() => setVideoOpen(false)} />
    </HomestayModalsContext.Provider>
  );
}

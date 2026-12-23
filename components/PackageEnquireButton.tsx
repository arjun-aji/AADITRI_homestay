"use client";

import React from "react";
import { ArrowRight, Calendar } from "lucide-react";
import { useHomestayModals } from "./HomestayModalsContext";

interface PackageEnquireButtonProps {
  packageTitle: string;
  duration: string;
  priceFormatted?: string;
  label?: string;
  variant?: "primary" | "outline";
  className?: string;
}

export function PackageEnquireButton({
  packageTitle,
  duration,
  priceFormatted,
  label = "Book This Package",
  variant = "primary",
  className = "",
}: PackageEnquireButtonProps) {
  const { openBooking } = useHomestayModals();

  const handleClick = () => {
    const pricePart = priceFormatted ? ` (${priceFormatted})` : "";
    openBooking({
      room: "Package / General Enquiry",
      message: `Hello! I would like to book / enquire about "${packageTitle}" (${duration}${pricePart}). Please share availability and details.`,
    });
  };

  if (variant === "outline") {
    return (
      <button
        type="button"
        onClick={handleClick}
        className={`inline-flex items-center justify-center gap-2 rounded-full border border-brand-brown/35 hover:bg-brand-brown hover:text-white hover:border-brand-brown text-brand-text text-xs sm:text-sm font-medium px-5 py-2.5 transition cursor-pointer ${className}`}
      >
        <span>{label}</span>
        <ArrowRight className="w-4 h-4" aria-hidden="true" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover text-white text-sm font-medium px-6 py-3 shadow-soft transition cursor-pointer ${className}`}
    >
      <Calendar className="w-4 h-4" aria-hidden="true" />
      <span>{label}</span>
      <ArrowRight className="w-4 h-4" aria-hidden="true" />
    </button>
  );
}

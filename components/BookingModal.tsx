"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, ExternalLink, Loader2, MessageCircle, X } from "lucide-react";
import { ROOMS, Room, SITE_CONFIG } from "@/lib/data";

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialRoom?: string;
  initialMessage?: string;
  rooms?: Room[];
  whatsappNumber?: string;
  shortName?: string;
}

interface FormState {
  name: string;
  phone: string;
  checkIn: string;
  checkOut: string;
  guests: string;
  room: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormState, string>>;

function getTodayDateString() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

export function BookingModal({
  isOpen,
  onClose,
  initialRoom,
  initialMessage,
  rooms = ROOMS,
  whatsappNumber = SITE_CONFIG.whatsappNumber,
  shortName = SITE_CONFIG.shortName,
}: BookingModalProps) {
  const today = useMemo(() => getTodayDateString(), []);
  const nameInputRef = useRef<HTMLInputElement>(null);
  const defaultRoomName = rooms[0]?.name || ROOMS[0].name;

  const [form, setForm] = useState<FormState>({
    name: "",
    phone: "",
    checkIn: "",
    checkOut: "",
    guests: "2",
    room: defaultRoomName,
    message: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setForm((prev) => ({
      ...prev,
      room: initialRoom || prev.room || defaultRoomName,
      message: initialMessage ?? "",
    }));
    setErrors({});
    setSubmitting(false);
    setSubmittedUrl(null);

    const focusTimer = window.setTimeout(() => {
      nameInputRef.current?.focus();
    }, 50);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, initialRoom, initialMessage, defaultRoomName, onClose]);

  if (!isOpen) return null;

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = "Please enter your full name.";
    }
    const digitsOnly = form.phone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      next.phone = "Please enter a valid 10-digit phone or WhatsApp number.";
    }
    if (!form.checkIn) {
      next.checkIn = "Please select a check-in date.";
    }
    if (!form.checkOut) {
      next.checkOut = "Please select a check-out date.";
    } else if (form.checkIn && form.checkOut < form.checkIn) {
      next.checkOut = "Check-out date must be on or after check-in.";
    }
    const guestsCount = Number(form.guests);
    if (!Number.isFinite(guestsCount) || guestsCount < 1 || guestsCount > 15) {
      next.guests = "Guests must be between 1 and 15.";
    }
    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setSubmitting(true);
    try {
      await fetch("/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: form.name.trim(),
          phone: form.phone.trim(),
          checkIn: form.checkIn,
          checkOut: form.checkOut,
          guests: Number(form.guests),
          room: form.room,
          message: form.message.trim(),
        }),
      });
    } catch {
      // Proceed to WhatsApp even if background DB save fails
    }

    const lines = [
      `Hello Aaditri Villa Inn – Varkala,`,
      ``,
      `I would like to enquire about a stay:`,
      `• Name: ${form.name.trim()}`,
      `• Phone: ${form.phone.trim()}`,
      `• Check-in: ${form.checkIn}`,
      `• Check-out: ${form.checkOut}`,
      `• Guests: ${form.guests}`,
      `• Room Preference: ${form.room}`,
      form.message.trim() ? `• Message: ${form.message.trim()}` : "",
    ].filter(Boolean);

    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      lines.join("\n")
    )}`;

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmittedUrl(whatsappUrl);
    setSubmitting(false);
  };

  const updateField = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div
        className="fixed inset-0 bg-black/65 backdrop-blur-xs"
        onClick={onClose}
      />

      <div className="relative z-10 w-full max-w-lg bg-brand-cream rounded-[24px] border border-brand-border shadow-2xl overflow-hidden max-h-[92vh] flex flex-col">
        {/* Header */}
        <div className="bg-brand-dark text-white px-6 py-5 flex items-center justify-between">
          <div>
            <p className="text-[10px] font-medium tracking-[0.22em] uppercase text-[#e6c7a8]">
              RESERVATION ENQUIRY
            </p>
            <h2
              id="booking-modal-title"
              className="font-serif text-2xl sm:text-[28px] font-medium leading-tight mt-0.5"
            >
              Book Your Stay
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="w-9 h-9 rounded-full border border-white/25 hover:bg-white/15 flex items-center justify-center transition cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-6 overflow-y-auto">
          {submittedUrl ? (
            <div className="py-4 text-center">
              <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" aria-hidden="true" />
              </div>
              <h3 className="font-serif text-2xl font-medium text-brand-text mt-4">
                Enquiry Ready on WhatsApp
              </h3>
              <p className="mt-2 text-sm text-brand-muted leading-relaxed max-w-sm mx-auto">
                Thank you, <span className="font-medium text-brand-text">{form.name}</span>.
                Your booking enquiry for <span className="font-medium text-brand-text">{form.room}</span>{" "}
                ({form.checkIn} to {form.checkOut}) has been prepared in WhatsApp.
              </p>

              <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
                <a
                  href={submittedUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#1f7a4c] hover:bg-[#18633d] text-white text-sm font-medium px-6 py-3 transition"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Open WhatsApp Chat</span>
                  <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full sm:w-auto rounded-full border border-brand-brown/30 hover:bg-brand-beige text-brand-text text-sm font-medium px-6 py-3 transition cursor-pointer"
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold text-brand-text mb-1.5"
                  >
                    Full Name <span className="text-red-600">*</span>
                  </label>
                  <input
                    ref={nameInputRef}
                    id="booking-name"
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="e.g. Arjun Nair"
                    className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text placeholder:text-brand-muted/60 focus:border-brand-bronze focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-700">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-brand-text mb-1.5"
                  >
                    Phone / WhatsApp <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    aria-invalid={Boolean(errors.phone)}
                    placeholder="+91 98765 43210"
                    className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text placeholder:text-brand-muted/60 focus:border-brand-bronze focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-700">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-checkin"
                    className="block text-xs font-semibold text-brand-text mb-1.5"
                  >
                    Check-in Date <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="booking-checkin"
                    type="date"
                    required
                    min={today}
                    value={form.checkIn}
                    onChange={(e) => updateField("checkIn", e.target.value)}
                    aria-invalid={Boolean(errors.checkIn)}
                    className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text focus:border-brand-bronze focus:outline-none"
                  />
                  {errors.checkIn && (
                    <p className="mt-1 text-xs text-red-700">
                      {errors.checkIn}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-checkout"
                    className="block text-xs font-semibold text-brand-text mb-1.5"
                  >
                    Check-out Date <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="booking-checkout"
                    type="date"
                    required
                    min={form.checkIn || today}
                    value={form.checkOut}
                    onChange={(e) => updateField("checkOut", e.target.value)}
                    aria-invalid={Boolean(errors.checkOut)}
                    className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text focus:border-brand-bronze focus:outline-none"
                  />
                  {errors.checkOut && (
                    <p className="mt-1 text-xs text-red-700">
                      {errors.checkOut}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="booking-guests"
                    className="block text-xs font-semibold text-brand-text mb-1.5"
                  >
                    Number of Guests <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="booking-guests"
                    type="number"
                    min={1}
                    max={15}
                    required
                    value={form.guests}
                    onChange={(e) => updateField("guests", e.target.value)}
                    aria-invalid={Boolean(errors.guests)}
                    className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text focus:border-brand-bronze focus:outline-none"
                  />
                  {errors.guests && (
                    <p className="mt-1 text-xs text-red-700">{errors.guests}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="booking-room"
                    className="block text-xs font-semibold text-brand-text mb-1.5"
                  >
                    Preferred Room
                  </label>
                  <select
                    id="booking-room"
                    value={form.room}
                    onChange={(e) => updateField("room", e.target.value)}
                    className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text focus:border-brand-bronze focus:outline-none"
                  >
                    {rooms.map((room) => (
                      <option key={room.id} value={room.name}>
                        {room.name} ({room.priceFormatted}/Night)
                      </option>
                    ))}
                    <option value="Package / General Enquiry">
                      Package / General Enquiry
                    </option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="booking-message"
                  className="block text-xs font-semibold text-brand-text mb-1.5"
                >
                  Message / Special Requests
                </label>
                <textarea
                  id="booking-message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  placeholder="Let us know if you need airport pickup, breakfast, or tour packages..."
                  className="w-full rounded-xl border border-brand-border bg-white px-3.5 py-2.5 text-sm text-brand-text placeholder:text-brand-muted/60 focus:border-brand-bronze focus:outline-none resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-brand-bronze hover:bg-brand-bronze-hover disabled:opacity-60 text-white text-sm font-medium py-3.5 px-6 shadow-sm transition cursor-pointer"
              >
                {submitting ? (
                  <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
                ) : (
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {submitting
                    ? "Saving Enquiry..."
                    : "Send Enquiry via WhatsApp"}
                </span>
              </button>

              <p className="text-[11px] text-center text-brand-muted">
                Direct reservations with {shortName} • Instant
                WhatsApp confirmation support
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

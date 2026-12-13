"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  AlertCircle,
  Calendar,
  CheckCircle2,
  Clock,
  Loader2,
  Users,
} from "lucide-react";

interface SlotAvailability {
  time: string;
  remainingTables: number;
  available: boolean;
}

interface ConfirmedBooking {
  confirmationCode: string;
  fullName: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests: string;
}

function getNextOpenDate(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  // Skip Mon (1) & Tue (2)
  while (d.getDay() === 1 || d.getDay() === 2) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split("T")[0];
}

export function ReservationSection() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("19:30");
  const [guests, setGuests] = useState(2);
  const [specialRequests, setSpecialRequests] = useState("");

  const [slots, setSlots] = useState<SlotAvailability[]>([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [generalError, setGeneralError] = useState<string | null>(null);
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    setDate(getNextOpenDate());
  }, []);

  useEffect(() => {
    if (!date) return;
    let cancelled = false;
    setLoadingSlots(true);
    fetch(`/api/reservations?date=${encodeURIComponent(date)}`)
      .then((res) => res.json())
      .then((data) => {
        if (!cancelled && Array.isArray(data.slots)) {
          setSlots(data.slots);
        }
      })
      .catch(() => {
        // fallback gracefully if offline
      })
      .finally(() => {
        if (!cancelled) setLoadingSlots(false);
      });

    return () => {
      cancelled = true;
    };
  }, [date]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFieldErrors({});
    setGeneralError(null);

    // Client-side pre-validation
    const errs: Record<string, string> = {};
    if (fullName.trim().length < 2) errs.fullName = "Please enter your full name.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errs.email = "Please provide a valid email address.";
    }
    if (!/^[+\d\s().-]{7,20}$/.test(phone.trim())) {
      errs.phone = "Please provide a valid contact phone number.";
    }
    if (!date) errs.date = "Please choose your preferred date.";

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch("/api/reservations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          date,
          time,
          guests,
          specialRequests,
        }),
      });

      const payload = await response.json();

      if (!response.ok || !payload.ok || !payload.reservation) {
        if (payload.errors) setFieldErrors(payload.errors);
        setGeneralError(
          payload.message || "Unable to confirm reservation. Please review your details."
        );
        return;
      }

      // Only show confirmation once backend confirms creation
      setConfirmed(payload.reservation);
    } catch {
      setGeneralError(
        "Unable to reach our reservation concierge. Please check your connection and try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setConfirmed(null);
    setFieldErrors({});
    setGeneralError(null);
    setSpecialRequests("");
  };

  const defaultTimes = [
    "12:30",
    "13:00",
    "13:30",
    "18:30",
    "19:00",
    "19:30",
    "20:00",
    "20:30",
    "21:00",
    "21:30",
  ];

  return (
    <section
      id="reservations"
      className="relative overflow-hidden bg-[#0B0A08] py-28 md:py-40"
    >
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/interior-dining.jpg"
          alt="Maison Étoile Candlelit Salon"
          fill
          sizes="100vw"
          className="object-cover opacity-30"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #0B0A08 0%, rgba(11,10,8,0.78) 45%, #0B0A08 100%)",
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-4xl px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[#C6A46A]">
            RESERVATIONS
          </p>
          <h2 className="mt-4 font-serif text-4xl sm:text-6xl font-light tracking-[-0.015em] text-[#F5F0E8]">
            Your table awaits.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm md:text-base text-[#B8AA96]">
            Some moments deserve a beautiful setting. Let us make yours extraordinary.
          </p>
        </motion.div>

        {/* Form Container */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="mt-12 border border-[#C6A46A]/25 bg-[#15120F]/92 p-7 sm:p-11 backdrop-blur-xl shadow-2xl"
        >
          {confirmed ? (
            <div className="py-6 text-center">
              <CheckCircle2 className="mx-auto h-12 w-12 text-[#C6A46A] stroke-[1.25]" />
              <p className="mt-5 text-[11px] tracking-[0.28em] uppercase text-[#C6A46A]">
                RESERVATION CONFIRMED
              </p>
              <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-[#F5F0E8]">
                We look forward to welcoming you, {confirmed.fullName}.
              </h3>
              <p className="mt-3 text-sm text-[#B8AA96]">
                A confirmation dossier has been prepared for{" "}
                <span className="text-[#E9D6B5]">{confirmed.email}</span>.
              </p>

              <div className="mx-auto mt-8 grid max-w-lg grid-cols-2 gap-4 border border-[#C6A46A]/25 bg-[#0B0A08]/60 p-6 text-left text-xs">
                <div>
                  <span className="block text-[10px] tracking-[0.2em] uppercase text-[#B8AA96]">
                    Reference
                  </span>
                  <span className="mt-1 block font-serif text-lg text-[#C6A46A]">
                    {confirmed.confirmationCode}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-[0.2em] uppercase text-[#B8AA96]">
                    Party Size
                  </span>
                  <span className="mt-1 block font-serif text-lg text-[#F5F0E8]">
                    {confirmed.guests} {confirmed.guests === 1 ? "Guest" : "Guests"}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-[0.2em] uppercase text-[#B8AA96]">
                    Date
                  </span>
                  <span className="mt-1 block text-sm text-[#F5F0E8]">
                    {confirmed.date}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-[0.2em] uppercase text-[#B8AA96]">
                    Seating
                  </span>
                  <span className="mt-1 block text-sm text-[#F5F0E8]">
                    {confirmed.time}
                  </span>
                </div>
              </div>

              <button
                onClick={resetForm}
                className="mt-8 border border-[#C6A46A]/65 px-7 py-3 text-xs tracking-[0.2em] uppercase text-[#E9D6B5] hover:bg-[#C6A46A] hover:text-[#0B0A08] transition-colors"
              >
                Make Another Reservation
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {generalError && (
                <div className="flex items-start gap-3 border border-red-400/35 bg-red-950/35 p-4 text-sm text-red-200">
                  <AlertCircle className="h-4 w-4 shrink-0 mt-0.5 text-red-300" />
                  <span>{generalError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="res-name"
                    className="mb-2 block text-[10px] tracking-[0.24em] uppercase text-[#C6A46A]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="res-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Claire Beaumont"
                    className="w-full border border-[#C6A46A]/25 bg-[#0B0A08]/80 px-4 py-3.5 text-sm text-[#F5F0E8] placeholder:text-[#B8AA96]/40 focus:border-[#C6A46A] focus:outline-none transition-colors"
                  />
                  {fieldErrors.fullName && (
                    <p className="mt-1.5 text-xs text-red-300">{fieldErrors.fullName}</p>
                  )}
                </div>

                {/* Email Address */}
                <div>
                  <label
                    htmlFor="res-email"
                    className="mb-2 block text-[10px] tracking-[0.24em] uppercase text-[#C6A46A]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="res-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="claire@example.com"
                    className="w-full border border-[#C6A46A]/25 bg-[#0B0A08]/80 px-4 py-3.5 text-sm text-[#F5F0E8] placeholder:text-[#B8AA96]/40 focus:border-[#C6A46A] focus:outline-none transition-colors"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-red-300">{fieldErrors.email}</p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="res-phone"
                    className="mb-2 block text-[10px] tracking-[0.24em] uppercase text-[#C6A46A]"
                  >
                    Phone Number *
                  </label>
                  <input
                    id="res-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+33 6 12 34 56 78"
                    className="w-full border border-[#C6A46A]/25 bg-[#0B0A08]/80 px-4 py-3.5 text-sm text-[#F5F0E8] placeholder:text-[#B8AA96]/40 focus:border-[#C6A46A] focus:outline-none transition-colors"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs text-red-300">{fieldErrors.phone}</p>
                  )}
                </div>

                {/* Number of Guests */}
                <div>
                  <label
                    htmlFor="res-guests"
                    className="mb-2 flex items-center gap-2 text-[10px] tracking-[0.24em] uppercase text-[#C6A46A]"
                  >
                    <Users className="h-3 w-3" />
                    Number of Guests *
                  </label>
                  <select
                    id="res-guests"
                    value={guests}
                    onChange={(e) => setGuests(Number(e.target.value))}
                    className="w-full border border-[#C6A46A]/25 bg-[#0B0A08]/80 px-4 py-3.5 text-sm text-[#F5F0E8] focus:border-[#C6A46A] focus:outline-none transition-colors"
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
                      <option key={n} value={n} className="bg-[#15120F]">
                        {n} {n === 1 ? "Guest" : "Guests"}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.guests && (
                    <p className="mt-1.5 text-xs text-red-300">{fieldErrors.guests}</p>
                  )}
                </div>

                {/* Preferred Date */}
                <div>
                  <label
                    htmlFor="res-date"
                    className="mb-2 flex items-center gap-2 text-[10px] tracking-[0.24em] uppercase text-[#C6A46A]"
                  >
                    <Calendar className="h-3 w-3" />
                    Preferred Date *
                  </label>
                  <input
                    id="res-date"
                    type="date"
                    required
                    min={new Date().toISOString().split("T")[0]}
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full border border-[#C6A46A]/25 bg-[#0B0A08]/80 px-4 py-3.5 text-sm text-[#F5F0E8] [color-scheme:dark] focus:border-[#C6A46A] focus:outline-none transition-colors"
                  />
                  {fieldErrors.date && (
                    <p className="mt-1.5 text-xs text-red-300">{fieldErrors.date}</p>
                  )}
                </div>

                {/* Preferred Time */}
                <div>
                  <label
                    htmlFor="res-time"
                    className="mb-2 flex items-center justify-between text-[10px] tracking-[0.24em] uppercase text-[#C6A46A]"
                  >
                    <span className="flex items-center gap-2">
                      <Clock className="h-3 w-3" />
                      Preferred Seating *
                    </span>
                    {loadingSlots && (
                      <span className="text-[9px] text-[#B8AA96]">Checking tables...</span>
                    )}
                  </label>
                  <select
                    id="res-time"
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full border border-[#C6A46A]/25 bg-[#0B0A08]/80 px-4 py-3.5 text-sm text-[#F5F0E8] focus:border-[#C6A46A] focus:outline-none transition-colors"
                  >
                    {(slots.length > 0
                      ? slots
                      : defaultTimes.map((t) => ({
                          time: t,
                          remainingTables: 6,
                          available: true,
                        }))
                    ).map((slot) => (
                      <option
                        key={slot.time}
                        value={slot.time}
                        disabled={!slot.available}
                        className="bg-[#15120F]"
                      >
                        {slot.time} {slot.available ? `(${slot.remainingTables} tables)` : "— Waitlist"}
                      </option>
                    ))}
                  </select>
                  {fieldErrors.time && (
                    <p className="mt-1.5 text-xs text-red-300">{fieldErrors.time}</p>
                  )}
                </div>
              </div>

              {/* Special Requests */}
              <div>
                <label
                  htmlFor="res-requests"
                  className="mb-2 block text-[10px] tracking-[0.24em] uppercase text-[#C6A46A]"
                >
                  Special Requests, Allergies & Occasions
                </label>
                <textarea
                  id="res-requests"
                  rows={3}
                  value={specialRequests}
                  onChange={(e) => setSpecialRequests(e.target.value)}
                  placeholder="Dietary preferences, wine pairing inquiries, or celebration notes..."
                  className="w-full border border-[#C6A46A]/25 bg-[#0B0A08]/80 px-4 py-3 text-sm text-[#F5F0E8] placeholder:text-[#B8AA96]/40 focus:border-[#C6A46A] focus:outline-none transition-colors"
                />
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
                <p className="text-xs text-[#B8AA96]">
                  Open Wednesday — Sunday. Monday & Tuesday reserved for private salons.
                </p>
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-3 bg-[#C6A46A] px-9 py-4 text-xs font-medium tracking-[0.22em] uppercase text-[#0B0A08] transition-all duration-300 hover:bg-[#E9D6B5] disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Confirming...
                    </>
                  ) : (
                    "Confirm Reservation"
                  )}
                </button>
              </div>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}

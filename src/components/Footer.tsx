"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Check, Instagram, Loader2 } from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurant";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [message, setMessage] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setMessage("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setStatus("error");
        setMessage(data.message || "Please enter a valid email.");
        return;
      }
      setStatus("success");
      setMessage(data.message);
      setEmail("");
    } catch {
      setStatus("error");
      setMessage("Unable to subscribe right now.");
    }
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <footer className="border-t border-[#C6A46A]/20 bg-[#0B0A08] pt-24 pb-12">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Animated Monumental Wordmark Reveal */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-40px" }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="border-b border-[#C6A46A]/15 pb-16 text-center"
        >
          <p className="font-serif text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-light tracking-[0.2em] text-gradient-gold">
            MAISON ÉTOILE
          </p>
          <p className="mt-5 font-serif text-lg sm:text-xl italic text-[#B8AA96]">
            {RESTAURANT_INFO.tagline}
          </p>
        </motion.div>

        {/* Footer Grid */}
        <div className="grid grid-cols-1 gap-12 py-16 md:grid-cols-12">
          {/* Navigation */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#C6A46A]">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-[#B8AA96]">
              {[
                { label: "Home", id: "experience" },
                { label: "Our Story", id: "story" },
                { label: "Menu", id: "menu" },
                { label: "Gallery", id: "gallery" },
                { label: "Reservations", id: "reservations" },
                { label: "Contact", id: "location" },
              ].map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollTo(item.id)}
                    className="luxury-link transition-colors hover:text-[#F5F0E8]"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Address & Hours */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#C6A46A]">
              Salon & Hours
            </p>
            <div className="space-y-3 text-sm text-[#B8AA96]">
              <p className="text-[#F5F0E8]">{RESTAURANT_INFO.address.full}</p>
              <p>{RESTAURANT_INFO.phone}</p>
              <p>{RESTAURANT_INFO.email}</p>
              <div className="pt-2 space-y-1 text-xs">
                {RESTAURANT_INFO.hours.map((h) => (
                  <p key={h.days}>
                    <span className="text-[#E9D6B5]">{h.days}:</span> {h.time}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Newsletter Subscription */}
          <div className="md:col-span-5 space-y-4">
            <p className="text-[10px] tracking-[0.28em] uppercase text-[#C6A46A]">
              Private Journal
            </p>
            <p className="text-sm leading-relaxed text-[#B8AA96]">
              Receive seasonal menu unveilings, cellar harvest notes, and invitations to
              private winemaker dinners.
            </p>

            <form onSubmit={handleSubscribe} className="mt-4 flex">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-label="Newsletter email address"
                className="w-full border border-[#C6A46A]/30 border-r-0 bg-[#15120F] px-4 py-3 text-sm text-[#F5F0E8] placeholder:text-[#B8AA96]/45 focus:border-[#C6A46A] focus:outline-none"
              />
              <button
                type="submit"
                disabled={status === "loading"}
                aria-label="Subscribe to newsletter"
                className="inline-flex items-center justify-center border border-[#C6A46A] bg-[#C6A46A] px-5 text-[#0B0A08] transition-colors hover:bg-[#E9D6B5] disabled:opacity-60"
              >
                {status === "loading" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : status === "success" ? (
                  <Check className="h-4 w-4" />
                ) : (
                  <ArrowRight className="h-4 w-4" />
                )}
              </button>
            </form>

            {message && (
              <p
                className={`text-xs ${
                  status === "error" ? "text-red-300" : "text-[#C6A46A]"
                }`}
              >
                {message}
              </p>
            )}

            <div className="pt-3 flex items-center gap-4">
              <a
                href={RESTAURANT_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-[#B8AA96] hover:text-[#C6A46A] transition-colors"
              >
                <Instagram className="h-4 w-4" />
                Instagram
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-[#C6A46A]/15 pt-8 text-[11px] tracking-[0.16em] uppercase text-[#B8AA96]/70 sm:flex-row">
          <span>© {new Date().getFullYear()} MAISON ÉTOILE. All Rights Reserved.</span>
          <span>Paris · Haute Gastronomie</span>
        </div>
      </div>
    </footer>
  );
}

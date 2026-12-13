"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Clock,
  Instagram,
  Mail,
  MapPin,
  Navigation,
  Phone,
} from "lucide-react";
import { RESTAURANT_INFO } from "@/data/restaurant";

export function LocationSection() {
  return (
    <section id="location" className="bg-[#15120F] py-28 md:py-40">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-14 px-6 md:px-12 lg:grid-cols-12 lg:items-center">
        {/* Left: Contact Information & Hours */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="lg:col-span-6"
        >
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C6A46A]" />
            <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#C6A46A]">
              VISIT US
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.06] tracking-[-0.015em] text-[#F5F0E8]">
            We look forward to welcoming you.
          </h2>

          <div className="mt-10 space-y-7 border-t border-[#C6A46A]/20 pt-8">
            <div className="flex items-start gap-4">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#C6A46A]" />
              <div>
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C6A46A]">
                  Address
                </p>
                <p className="mt-1 text-base text-[#F5F0E8]">
                  {RESTAURANT_INFO.address.street}
                </p>
                <p className="text-sm text-[#B8AA96]">
                  {RESTAURANT_INFO.address.city}, {RESTAURANT_INFO.address.country}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#C6A46A]" />
                <div>
                  <p className="text-[10px] tracking-[0.24em] uppercase text-[#C6A46A]">
                    Concierge
                  </p>
                  <a
                    href={`tel:${RESTAURANT_INFO.phone.replace(/\s+/g, "")}`}
                    className="mt-1 block text-sm text-[#F5F0E8] hover:text-[#C6A46A] transition-colors"
                  >
                    {RESTAURANT_INFO.phone}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#C6A46A]" />
                <div>
                  <p className="text-[10px] tracking-[0.24em] uppercase text-[#C6A46A]">
                    Email
                  </p>
                  <a
                    href={`mailto:${RESTAURANT_INFO.email}`}
                    className="mt-1 block text-sm text-[#F5F0E8] hover:text-[#C6A46A] transition-colors"
                  >
                    {RESTAURANT_INFO.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <Clock className="mt-1 h-4 w-4 shrink-0 text-[#C6A46A]" />
              <div className="w-full">
                <p className="text-[10px] tracking-[0.24em] uppercase text-[#C6A46A]">
                  Opening Hours
                </p>
                <div className="mt-2 space-y-2">
                  {RESTAURANT_INFO.hours.map((row) => (
                    <div
                      key={row.days}
                      className="flex flex-wrap justify-between gap-2 border-b border-[#C6A46A]/10 pb-1.5 text-sm"
                    >
                      <span className="text-[#F5F0E8]">{row.days}</span>
                      <span className="text-[#B8AA96]">{row.time}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={RESTAURANT_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 bg-[#C6A46A] px-7 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#0B0A08] transition-colors hover:bg-[#E9D6B5]"
            >
              <Navigation className="h-3.5 w-3.5" />
              Get Directions
            </a>
            <a
              href={RESTAURANT_INFO.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 border border-[#C6A46A]/60 px-7 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#E9D6B5] transition-colors hover:border-[#C6A46A] hover:bg-[#C6A46A]/15"
            >
              <Instagram className="h-3.5 w-3.5" />
              @maisonetoile.paris
            </a>
          </div>
        </motion.div>

        {/* Right: Split Architectural Kitchen Imagery + Embedded Interactive Google Map */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.85, delay: 0.1 }}
          className="space-y-5 lg:col-span-6"
        >
          <div className="relative aspect-[16/10] w-full overflow-hidden border border-[#C6A46A]/20">
            <Image
              src="/images/interior-kitchen.jpg"
              alt="Maison Étoile Open Hearth Kitchen"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A08]/80 via-transparent to-transparent" />
            <div className="absolute bottom-5 left-6">
              <p className="text-[10px] tracking-[0.24em] uppercase text-[#C6A46A]">
                PLACE VENDÔME · PARIS IER
              </p>
              <p className="font-serif text-xl text-[#F5F0E8]">
                Private Courtyard Valet & Chauffeur Arrival
              </p>
            </div>
          </div>

          {/* Embedded Google Map styled to harmonize with dark obsidian palette */}
          <div className="relative h-64 w-full overflow-hidden border border-[#C6A46A]/20 bg-[#0B0A08]">
            <iframe
              title="Maison Étoile Location Map"
              src="https://maps.google.com/maps?q=18%20Place%20Vend%C3%B4me,%2075001%20Paris&t=&z=15&ie=UTF8&iwloc=&output=embed"
              className="h-full w-full border-0 grayscale invert contrast-125 opacity-75"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
            <div className="pointer-events-none absolute inset-0 border border-[#C6A46A]/20" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}

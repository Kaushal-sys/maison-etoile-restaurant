"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";

export function OurStory() {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#15120F] py-28 md:py-40"
    >
      {/* Subtle radial bronze ambient glow */}
      <div
        className="pointer-events-none absolute -right-40 top-1/2 h-[540px] w-[540px] -translate-y-1/2 rounded-full opacity-20 blur-3xl"
        style={{ background: "radial-gradient(circle, #C6A46A 0%, transparent 70%)" }}
      />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-14 px-6 md:px-12 lg:grid-cols-12 lg:gap-20">
        {/* Left: Cinematic Chef Portrait with Editorial Reveal Mask */}
        <motion.div
          initial={{ opacity: 0, clipPath: "inset(8% 0% 8% 0%)" }}
          whileInView={{ opacity: 1, clipPath: "inset(0% 0% 0% 0%)" }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
          className="relative lg:col-span-6"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#C6A46A]/20 bg-[#0B0A08]">
            <Image
              src="/images/chef-story.jpg"
              alt="Chef Laurent Delacroix plating at Maison Étoile"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover transition-transform duration-1000 hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A08]/80 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between border-t border-[#C6A46A]/25 pt-4">
              <div>
                <p className="text-[10px] tracking-[0.26em] uppercase text-[#C6A46A]">
                  Executive Chef & Patron
                </p>
                <p className="mt-1 font-serif text-xl text-[#F5F0E8]">
                  Laurent Delacroix
                </p>
              </div>
              <span className="text-[11px] tracking-[0.18em] uppercase text-[#B8AA96]">
                Paris · Est. 2019
              </span>
            </div>
          </div>
        </motion.div>

        {/* Right: Editorial Philosophy Copy */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="mb-5 flex items-center gap-3">
            <span className="h-px w-10 bg-[#C6A46A]" />
            <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#C6A46A]">
              OUR PHILOSOPHY
            </span>
          </div>

          <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.06] tracking-[-0.015em] text-[#F5F0E8]">
            More than dining.{" "}
            <span className="italic text-[#E9D6B5]">A celebration of artistry.</span>
          </h2>

          <p className="mt-8 text-base md:text-lg leading-relaxed text-[#B8AA96]">
            At MAISON ÉTOILE, we believe the finest experiences are created through
            passion, creativity, and attention to every detail. Our approach combines
            seasonal inspiration, exceptional ingredients, and thoughtful hospitality
            to create moments worth remembering.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-y border-[#C6A46A]/20 py-7">
            <div>
              <p className="font-serif text-3xl text-[#E9D6B5]">28</p>
              <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[#B8AA96]">
                Intimate Covers
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#E9D6B5]">14</p>
              <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[#B8AA96]">
                Local Artisans
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#E9D6B5]">9</p>
              <p className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[#B8AA96]">
                Seasonal Acts
              </p>
            </div>
          </div>

          <div className="mt-10">
            <button
              onClick={() => setModalOpen(true)}
              className="group inline-flex items-center gap-3 border border-[#C6A46A]/70 px-8 py-4 text-xs font-medium tracking-[0.22em] uppercase text-[#E9D6B5] transition-all duration-300 hover:border-[#C6A46A] hover:bg-[#C6A46A] hover:text-[#0B0A08]"
            >
              Discover Our Story
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>
        </motion.div>
      </div>

      {/* Chef's Manifesto Modal */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B0A08]/90 p-6 backdrop-blur-md"
            onClick={() => setModalOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.4 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto border border-[#C6A46A]/30 bg-[#15120F] p-8 md:p-12"
            >
              <button
                onClick={() => setModalOpen(false)}
                aria-label="Close story modal"
                className="absolute right-6 top-6 p-2 text-[#B8AA96] hover:text-[#F5F0E8]"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="text-[11px] tracking-[0.28em] uppercase text-[#C6A46A]">
                THE HOUSE CHRONICLE
              </p>
              <h3 className="mt-3 font-serif text-3xl md:text-4xl font-light text-[#F5F0E8]">
                Craft, Terroir & Quiet Permanence
              </h3>
              <div className="mt-6 space-y-4 text-sm md:text-base leading-relaxed text-[#B8AA96]">
                <p>
                  Born in an 18th-century limestone courtyard off Place Vendôme, MAISON
                  ÉTOILE was conceived by Chef Laurent Delacroix as an intimate
                  sanctuary of seven marble tables and an open travertine hearth.
                </p>
                <p>
                  Every morning begins directly with our coastal line-fishermen in
                  Brittany, biodynamic market gardeners in Île-de-France, and winter
                  truffle foragers in Périgord. Nothing enters the kitchen without a
                  story of soil, tide, and craft.
                </p>
                <p>
                  Our cellar preserves 640 rare Burgundian, Champagne, and Rhône
                  selections curated by Head Sommelier Camille Vasseur to dialogue
                  with every course.
                </p>
              </div>
              <div className="mt-8 border-t border-[#C6A46A]/20 pt-6 flex items-center justify-between">
                <span className="font-serif italic text-lg text-[#E9D6B5]">
                  — Laurent Delacroix
                </span>
                <button
                  onClick={() => {
                    setModalOpen(false);
                    document.getElementById("reservations")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-[#C6A46A] px-6 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[#0B0A08] hover:bg-[#E9D6B5] transition-colors"
                >
                  Reserve a Table
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

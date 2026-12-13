"use client";

import React, { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import { GALLERY_ITEMS } from "@/data/restaurant";

export function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const close = useCallback(() => setSelectedIndex(null), []);
  const prev = useCallback(() => {
    setSelectedIndex((i) =>
      i === null ? null : (i - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
    );
  }, []);
  const next = useCallback(() => {
    setSelectedIndex((i) => (i === null ? null : (i + 1) % GALLERY_ITEMS.length));
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedIndex, close, prev, next]);

  return (
    <section id="gallery" className="bg-[#15120F] py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C6A46A]" />
              <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#C6A46A]">
                VISUAL CHRONICLE
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-[-0.015em] text-[#F5F0E8]">
              Moments in light and flavour.
            </h2>
          </div>
          <p className="max-w-md text-sm md:text-base text-[#B8AA96]">
            Select any frame to step inside our kitchen, salon, and seasonal table
            compositions in fullscreen detail.
          </p>
        </div>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-12 auto-rows-[260px] md:auto-rows-[300px]">
          {GALLERY_ITEMS.map((item, idx) => {
            const spanClass =
              idx === 0
                ? "lg:col-span-5 lg:row-span-2"
                : idx === 1
                ? "lg:col-span-7 lg:row-span-1"
                : idx === 2
                ? "lg:col-span-3 lg:row-span-1"
                : idx === 3
                ? "lg:col-span-4 lg:row-span-1"
                : idx === 4
                ? "lg:col-span-7 lg:row-span-1"
                : idx === 5
                ? "lg:col-span-5 lg:row-span-2"
                : "lg:col-span-7 lg:row-span-1";

            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.7, delay: idx * 0.05 }}
                onClick={() => setSelectedIndex(idx)}
                className={`group relative overflow-hidden border border-[#C6A46A]/15 bg-[#0B0A08] text-left ${spanClass}`}
              >
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A08]/90 via-[#0B0A08]/15 to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-95" />

                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center border border-[#C6A46A]/40 bg-[#0B0A08]/60 text-[#E9D6B5] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>

                <div className="absolute bottom-0 left-0 right-0 p-5 md:p-6">
                  <span className="text-[9px] tracking-[0.26em] uppercase text-[#C6A46A]">
                    {item.category}
                  </span>
                  <h3 className="mt-1 font-serif text-xl md:text-2xl font-light text-[#F5F0E8]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 max-w-md text-xs text-[#B8AA96] opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                    {item.caption}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Fullscreen Editorial Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[80] flex flex-col justify-between bg-[#0B0A08]/96 p-6 md:p-10 backdrop-blur-xl"
            onClick={close}
          >
            <div
              className="flex items-center justify-between"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3">
                <span className="text-[10px] tracking-[0.28em] uppercase text-[#C6A46A]">
                  {GALLERY_ITEMS[selectedIndex].category}
                </span>
                <span className="text-xs text-[#B8AA96]">
                  0{selectedIndex + 1} / 0{GALLERY_ITEMS.length}
                </span>
              </div>
              <button
                onClick={close}
                aria-label="Close gallery lightbox"
                className="border border-[#C6A46A]/30 p-2.5 text-[#E9D6B5] hover:border-[#C6A46A] transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className="relative my-6 flex-1 w-full max-w-5xl mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <Image
                src={GALLERY_ITEMS[selectedIndex].image}
                alt={GALLERY_ITEMS[selectedIndex].title}
                fill
                sizes="100vw"
                className="object-contain"
                priority
              />
            </div>

            <div
              className="mx-auto flex w-full max-w-5xl items-center justify-between gap-6 border-t border-[#C6A46A]/20 pt-5"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <h3 className="font-serif text-2xl text-[#F5F0E8]">
                  {GALLERY_ITEMS[selectedIndex].title}
                </h3>
                <p className="mt-1 text-sm text-[#B8AA96]">
                  {GALLERY_ITEMS[selectedIndex].caption}
                </p>
              </div>
              <div className="flex items-center gap-3 shrink-0">
                <button
                  onClick={prev}
                  aria-label="Previous image"
                  className="border border-[#C6A46A]/40 p-3 text-[#E9D6B5] hover:bg-[#C6A46A] hover:text-[#0B0A08] transition-colors"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  onClick={next}
                  aria-label="Next image"
                  className="border border-[#C6A46A]/40 p-3 text-[#E9D6B5] hover:bg-[#C6A46A] hover:text-[#0B0A08] transition-colors"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

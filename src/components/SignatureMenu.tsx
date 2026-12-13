"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Sparkles, Wine, X } from "lucide-react";
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  RESTAURANT_INFO,
} from "@/data/restaurant";

const CATEGORY_GRADIENTS: Record<MenuCategory, string> = {
  "Amuse-Bouche":
    "radial-gradient(circle at 20% 20%, rgba(198,164,106,0.12), transparent 60%)",
  Starters:
    "radial-gradient(circle at 80% 25%, rgba(142,114,80,0.14), transparent 60%)",
  "Main Courses":
    "radial-gradient(circle at 50% 20%, rgba(233,214,181,0.10), transparent 62%)",
  Desserts:
    "radial-gradient(circle at 25% 75%, rgba(198,164,106,0.15), transparent 60%)",
  "Signature Beverages":
    "radial-gradient(circle at 75% 70%, rgba(184,170,150,0.12), transparent 60%)",
};

export function SignatureMenu() {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>("Main Courses");
  const [fullMenuOpen, setFullMenuOpen] = useState(false);

  const activeCategoryMeta = MENU_CATEGORIES.find((c) => c.name === activeCategory);
  const filteredDishes = MENU_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[#0B0A08] py-28 md:py-40 transition-all duration-700"
      style={{ backgroundImage: CATEGORY_GRADIENTS[activeCategory] }}
    >
      <div className="mx-auto max-w-7xl px-6 md:px-12">
        {/* Header */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-10 bg-[#C6A46A]" />
              <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#C6A46A]">
                SEASONAL GASTRONOMY
              </span>
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.06] tracking-[-0.015em] text-[#F5F0E8]">
              A collection of culinary creations.
            </h2>
            <p className="mt-5 text-base md:text-lg text-[#B8AA96]">
              Thoughtfully composed dishes, inspired by the seasons and crafted to
              delight every sense.
            </p>
          </div>

          <button
            onClick={() => setFullMenuOpen(true)}
            className="group inline-flex self-start lg:self-end items-center gap-3 border border-[#C6A46A]/65 px-7 py-3.5 text-xs font-medium tracking-[0.22em] uppercase text-[#E9D6B5] transition-all duration-300 hover:border-[#C6A46A] hover:bg-[#C6A46A] hover:text-[#0B0A08]"
          >
            Explore the Full Menu
            <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>

        {/* Category Tabs */}
        <div className="mt-14 border-b border-[#C6A46A]/20">
          <div className="flex flex-wrap gap-2 sm:gap-6 md:gap-10">
            {MENU_CATEGORIES.map((cat) => {
              const isActive = cat.name === activeCategory;
              return (
                <button
                  key={cat.name}
                  onClick={() => setActiveCategory(cat.name)}
                  className={`relative pb-4 text-left transition-colors duration-300 ${
                    isActive
                      ? "text-[#F5F0E8]"
                      : "text-[#B8AA96]/70 hover:text-[#E9D6B5]"
                  }`}
                >
                  <span className="block text-[9px] tracking-[0.24em] uppercase text-[#C6A46A]">
                    {cat.mood}
                  </span>
                  <span className="mt-1 block font-serif text-lg sm:text-xl md:text-2xl font-light">
                    {cat.name}
                  </span>
                  {isActive && (
                    <motion.span
                      layoutId="menu-category-underline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#C6A46A]"
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Category Mood Sub-banner */}
        {activeCategoryMeta && (
          <div className="mt-6 flex items-center justify-between text-xs tracking-[0.14em] uppercase text-[#B8AA96]">
            <span>{activeCategoryMeta.subtitle}</span>
            <span className="hidden sm:inline text-[#C6A46A]">
              {RESTAURANT_INFO.tastingPrice}
            </span>
          </div>
        )}

        {/* Interactive Dish Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-2"
          >
            {filteredDishes.map((dish) => (
              <article
                key={dish.id}
                className="group relative flex flex-col overflow-hidden border border-[#C6A46A]/18 bg-[#15120F]/90 transition-all duration-500 hover:border-[#C6A46A]/55 sm:flex-row"
              >
                {/* Dish Photography */}
                <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden sm:aspect-auto sm:w-56 md:w-64">
                  <Image
                    src={dish.image}
                    alt={dish.name}
                    fill
                    sizes="(max-width: 640px) 100vw, 260px"
                    className="object-cover transition-transform duration-700 group-hover:scale-108"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#15120F]/80 via-transparent to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-[#15120F]/35" />
                  {dish.featured && (
                    <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 border border-[#C6A46A]/50 bg-[#0B0A08]/80 px-2.5 py-1 text-[9px] tracking-[0.2em] uppercase text-[#E9D6B5] backdrop-blur-sm">
                      <Sparkles className="h-2.5 w-2.5 text-[#C6A46A]" />
                      Chef&apos;s Signature
                    </span>
                  )}
                </div>

                {/* Dish Details */}
                <div className="flex flex-1 flex-col justify-between p-6 md:p-7">
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <p className="font-serif text-sm italic text-[#C6A46A]">
                          {dish.frenchSubtitle}
                        </p>
                        <h3 className="mt-1 font-serif text-2xl font-light text-[#F5F0E8] transition-colors group-hover:text-[#E9D6B5]">
                          {dish.name}
                        </h3>
                      </div>
                      <span className="shrink-0 font-serif text-xl text-[#E9D6B5]">
                        {dish.price}
                      </span>
                    </div>

                    <p className="mt-3 text-sm leading-relaxed text-[#B8AA96]">
                      {dish.description}
                    </p>
                  </div>

                  <div className="mt-6 space-y-3 border-t border-[#C6A46A]/15 pt-4">
                    <div className="flex items-center gap-2 text-xs text-[#E9D6B5]/85">
                      <Wine className="h-3.5 w-3.5 shrink-0 text-[#C6A46A]" />
                      <span className="truncate">{dish.pairingNote}</span>
                    </div>

                    {dish.dietary && dish.dietary.length > 0 && (
                      <div className="flex flex-wrap gap-1.5">
                        {dish.dietary.map((badge) => (
                          <span
                            key={badge}
                            className="border border-[#8E7250]/40 px-2 py-0.5 text-[9px] tracking-[0.18em] uppercase text-[#B8AA96]"
                          >
                            {badge}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Full Tasting Menu Modal */}
      <AnimatePresence>
        {fullMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B0A08]/92 p-4 sm:p-6 backdrop-blur-md"
            onClick={() => setFullMenuOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 16 }}
              transition={{ duration: 0.38 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-4xl overflow-y-auto border border-[#C6A46A]/35 bg-[#15120F] p-7 sm:p-12"
            >
              <button
                onClick={() => setFullMenuOpen(false)}
                aria-label="Close full menu"
                className="absolute right-6 top-6 p-2 text-[#B8AA96] hover:text-[#F5F0E8]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="text-center border-b border-[#C6A46A]/25 pb-8">
                <p className="text-[10px] tracking-[0.32em] uppercase text-[#C6A46A]">
                  MAISON ÉTOILE · AUTUMN / WINTER
                </p>
                <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-light text-[#F5F0E8]">
                  Menu Dégustation
                </h3>
                <p className="mt-2 text-xs tracking-[0.18em] uppercase text-[#B8AA96]">
                  {RESTAURANT_INFO.tastingPrice} · {RESTAURANT_INFO.pairingPrice}
                </p>
              </div>

              <div className="mt-8 space-y-10">
                {MENU_CATEGORIES.map((cat) => {
                  const dishes = MENU_ITEMS.filter((i) => i.category === cat.name);
                  return (
                    <div key={cat.name}>
                      <h4 className="mb-4 border-b border-[#C6A46A]/15 pb-2 text-xs tracking-[0.26em] uppercase text-[#C6A46A]">
                        {cat.name}
                      </h4>
                      <div className="space-y-4">
                        {dishes.map((dish) => (
                          <div
                            key={dish.id}
                            className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                          >
                            <div>
                              <p className="font-serif text-xl text-[#F5F0E8]">
                                {dish.name}{" "}
                                <span className="ml-2 text-sm italic text-[#B8AA96]">
                                  — {dish.frenchSubtitle}
                                </span>
                              </p>
                              <p className="mt-1 text-xs text-[#B8AA96]/85">
                                {dish.description}
                              </p>
                            </div>
                            <span className="shrink-0 font-serif text-lg text-[#E9D6B5]">
                              {dish.price}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#C6A46A]/25 pt-6">
                <p className="text-xs text-[#B8AA96]">
                  Dietary accommodations prepared with 48 hours&apos; notice.
                </p>
                <button
                  onClick={() => {
                    setFullMenuOpen(false);
                    document.getElementById("reservations")?.scrollIntoView({ behavior: "smooth" });
                  }}
                  className="bg-[#C6A46A] px-7 py-3 text-[11px] font-medium tracking-[0.2em] uppercase text-[#0B0A08] hover:bg-[#E9D6B5] transition-colors"
                >
                  Reserve for Tasting
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

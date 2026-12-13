"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, X } from "lucide-react";

const NAV_LINKS = [
  { label: "The Experience", href: "#experience" },
  { label: "Our Story", href: "#story" },
  { label: "Menu", href: "#menu" },
  { label: "Gallery", href: "#gallery" },
  { label: "Location", href: "#location" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setMobileOpen(false);
    const id = href.replace("#", "");
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-[#C6A46A]/15 bg-[#0B0A08]/80 backdrop-blur-md py-4"
            : "border-b border-transparent bg-transparent py-6"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 md:px-12">
          {/* Left: Wordmark */}
          <a
            href="#experience"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick("#experience");
            }}
            className="group flex items-center gap-2.5"
          >
            <span className="font-serif text-lg sm:text-xl md:text-2xl font-light tracking-[0.22em] text-[#F5F0E8] transition-colors group-hover:text-[#E9D6B5]">
              MAISON ÉTOILE
            </span>
          </a>

          {/* Center: Navigation Links */}
          <nav className="hidden lg:flex items-center gap-9" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.href);
                }}
                className="luxury-link text-[11px] font-medium tracking-[0.2em] uppercase text-[#B8AA96] transition-colors duration-300 hover:text-[#F5F0E8]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right: Champagne-Gold Outlined CTA */}
          <div className="hidden lg:block">
            <a
              href="#reservations"
              onClick={(e) => {
                e.preventDefault();
                handleNavClick("#reservations");
              }}
              className="inline-block border border-[#C6A46A]/75 px-6 py-2.5 text-[11px] font-medium tracking-[0.22em] uppercase text-[#E9D6B5] transition-all duration-300 hover:border-[#C6A46A] hover:bg-[#C6A46A] hover:text-[#0B0A08]"
            >
              RESERVE A TABLE
            </a>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            onClick={() => setMobileOpen(true)}
            className="lg:hidden inline-flex items-center justify-center p-2 text-[#F5F0E8] hover:text-[#C6A46A] transition-colors"
            aria-label="Open navigation menu"
          >
            <Menu className="h-6 w-6 stroke-[1.25]" />
          </button>
        </div>
      </header>

      {/* Mobile Luxury Full-Screen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-[60] flex flex-col justify-between bg-[#0B0A08]/95 px-8 py-10 backdrop-blur-xl lg:hidden"
          >
            <div className="flex items-center justify-between">
              <span className="font-serif text-xl tracking-[0.22em] text-[#F5F0E8]">
                MAISON ÉTOILE
              </span>
              <button
                onClick={() => setMobileOpen(false)}
                className="p-2 text-[#B8AA96] hover:text-[#F5F0E8]"
                aria-label="Close navigation menu"
              >
                <X className="h-6 w-6 stroke-[1.25]" />
              </button>
            </div>

            <nav className="flex flex-col gap-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.4 }}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.href);
                  }}
                  className="font-serif text-3xl font-light tracking-[0.06em] text-[#F5F0E8] hover:text-[#C6A46A] transition-colors"
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>

            <div className="space-y-4 border-t border-[#C6A46A]/20 pt-6">
              <a
                href="#reservations"
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick("#reservations");
                }}
                className="block w-full border border-[#C6A46A] bg-[#C6A46A]/10 py-4 text-center text-xs font-medium tracking-[0.22em] uppercase text-[#E9D6B5]"
              >
                RESERVE A TABLE
              </a>
              <p className="text-center text-xs tracking-[0.14em] text-[#B8AA96]">
                18 Place Vendôme, Paris
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

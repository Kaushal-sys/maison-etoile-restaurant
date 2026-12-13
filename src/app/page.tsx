import React from "react";
import dynamic from "next/dynamic";
import { Navbar } from "@/components/Navbar";
import { OurStory } from "@/components/OurStory";
import { SignatureMenu } from "@/components/SignatureMenu";
import { GallerySection } from "@/components/GallerySection";
import { ReservationSection } from "@/components/ReservationSection";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";

const SignatureDishExperience = dynamic(
  () =>
    import("@/components/3d/SignatureDishExperience").then(
      (mod) => mod.SignatureDishExperience
    ),
  {
    ssr: false,
    loading: () => (
      <section className="relative flex h-screen w-full flex-col items-center justify-center bg-[#0B0A08] text-center">
        <p className="text-[10px] tracking-[0.34em] uppercase text-[#C6A46A]">
          AN EXTRAORDINARY DINING EXPERIENCE
        </p>
        <h1 className="mt-4 font-serif text-6xl md:text-8xl font-light tracking-[0.04em] text-[#F5F0E8]">
          MAISON ÉTOILE
        </h1>
        <p className="mt-4 text-xs tracking-[0.22em] uppercase text-[#B8AA96]">
          Preparing Culinary Stage...
        </p>
      </section>
    ),
  }
);

const RestaurantInteriorExperience = dynamic(
  () =>
    import("@/components/3d/RestaurantInteriorExperience").then(
      (mod) => mod.RestaurantInteriorExperience
    ),
  {
    ssr: false,
    loading: () => (
      <section className="flex h-screen w-full items-center justify-center bg-[#0B0A08]">
        <p className="text-xs tracking-[0.26em] uppercase text-[#C6A46A]">
          Entering the Salon...
        </p>
      </section>
    ),
  }
);

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-[#0B0A08] text-[#F5F0E8]">
      <Navbar />

      {/* 1. Core 3D Exploded Culinary Storytelling Experience */}
      <SignatureDishExperience />

      {/* 2. Immersive 3D Architectural Restaurant Interior Walkthrough */}
      <RestaurantInteriorExperience />

      {/* 3. Our Story (Editorial Split-Screen) */}
      <OurStory />

      {/* 4. Signature Menu Showcase */}
      <SignatureMenu />

      {/* 5. Editorial Gallery with Fullscreen Lightbox */}
      <GallerySection />

      {/* 6. Functional Reservations Experience */}
      <ReservationSection />

      {/* 7. Location & Contact */}
      <LocationSection />

      {/* 8. Monumental Footer */}
      <Footer />
    </main>
  );
}

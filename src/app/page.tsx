import React from "react";
import { Navbar } from "@/components/Navbar";
import { SignatureDishExperience } from "@/components/3d/SignatureDishExperience";
import { RestaurantInteriorExperience } from "@/components/3d/RestaurantInteriorExperience";
import { OurStory } from "@/components/OurStory";
import { SignatureMenu } from "@/components/SignatureMenu";
import { GallerySection } from "@/components/GallerySection";
import { ReservationSection } from "@/components/ReservationSection";
import { LocationSection } from "@/components/LocationSection";
import { Footer } from "@/components/Footer";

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

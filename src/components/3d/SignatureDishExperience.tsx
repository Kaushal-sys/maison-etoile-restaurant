"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import {
  ContactShadows,
  Environment,
  Lightformer,
  PerformanceMonitor,
  Sparkles,
} from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, Sparkles as SparklesIcon } from "lucide-react";
import Image from "next/image";
import { DishModel } from "./DishModel";
import { STORY_BEATS } from "@/data/restaurant";

gsap.registerPlugin(ScrollTrigger);

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function DishCameraAndLights({
  progressRef,
  isLowPerf,
}: {
  progressRef: React.MutableRefObject<number>;
  isLowPerf: boolean;
}) {
  const { camera } = useThree();
  const keyLightRef = useRef<THREE.SpotLight>(null);
  const rimLightRef = useRef<THREE.PointLight>(null);
  const targetLook = useRef(new THREE.Vector3(0, 0.1, 0));

  useFrame((_, delta) => {
    const p = progressRef.current;
    const speed = Math.min(1, delta * 5.2);

    // Multi-segment cinematic camera choreography across 0..1 scroll progress
    let cx = 0;
    let cy = 2.4;
    let cz = 4.7;
    let lx = 0;
    let ly = 0.08;
    let lz = 0;

    if (p < 0.15) {
      // Beat 1: Hero slow push-in
      const t = p / 0.15;
      cx = lerp(0.0, 0.45, t);
      cy = lerp(2.55, 2.05, t);
      cz = lerp(4.85, 4.1, t);
      ly = lerp(0.05, 0.12, t);
    } else if (p < 0.4) {
      // Beat 2: Move closer & slightly lower to reveal separating ingredients
      const t = (p - 0.15) / 0.25;
      cx = lerp(0.45, 2.15, t);
      cy = lerp(2.05, 1.55, t);
      cz = lerp(4.1, 3.05, t);
      lx = lerp(0, 0.15, t);
      ly = lerp(0.12, 0.55, t);
    } else if (p < 0.65) {
      // Beat 3: Orbit gracefully around the exploded 3D constellation
      const t = (p - 0.4) / 0.25;
      const angle = lerp(0.62, 2.85, t);
      const radius = lerp(3.75, 4.05, Math.sin(t * Math.PI));
      cx = Math.sin(angle) * radius;
      cz = Math.cos(angle) * radius;
      cy = lerp(1.55, 1.95, t);
      lx = lerp(0.15, -0.1, t);
      ly = lerp(0.55, 0.82, Math.sin(t * Math.PI * 0.8));
    } else if (p < 0.85) {
      // Beat 4: Plating focus sweeping back to front-left 45deg elevation
      const t = (p - 0.65) / 0.2;
      const angle = lerp(2.85, 5.45, t);
      const radius = lerp(3.9, 3.65, t);
      cx = Math.sin(angle) * radius;
      cz = Math.cos(angle) * radius;
      cy = lerp(1.95, 2.25, t);
      lx = lerp(-0.1, 0, t);
      ly = lerp(0.75, 0.22, t);
    } else {
      // Beat 5: Final elegant orbit settling into warm hero composition
      const t = (p - 0.85) / 0.15;
      const angle = lerp(5.45, Math.PI * 2, t);
      const radius = lerp(3.65, 4.15, t);
      cx = Math.sin(angle) * radius;
      cz = Math.cos(angle) * radius;
      cy = lerp(2.25, 2.08, t);
      ly = lerp(0.22, 0.12, t);
    }

    camera.position.x = lerp(camera.position.x, cx, speed);
    camera.position.y = lerp(camera.position.y, cy, speed);
    camera.position.z = lerp(camera.position.z, cz, speed);

    targetLook.current.x = lerp(targetLook.current.x, lx, speed);
    targetLook.current.y = lerp(targetLook.current.y, ly, speed);
    targetLook.current.z = lerp(targetLook.current.z, lz, speed);
    camera.lookAt(targetLook.current);

    // Warm atmospheric lighting intensification toward Beat 5
    if (keyLightRef.current) {
      const targetIntensity = p > 0.8 ? lerp(48, 64, clamp01((p - 0.8) / 0.2)) : 48;
      keyLightRef.current.intensity = lerp(keyLightRef.current.intensity, targetIntensity, speed);
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = lerp(
        rimLightRef.current.intensity,
        p > 0.35 && p < 0.7 ? 14 : 9,
        speed
      );
    }
  });

  return (
    <>
      <ambientLight intensity={0.28} color="#f5e6cf" />
      <spotLight
        ref={keyLightRef}
        position={[2.8, 6.2, 3.4]}
        angle={0.46}
        penumbra={0.85}
        intensity={48}
        color="#ffe6c2"
        castShadow={!isLowPerf}
        shadow-mapSize-width={isLowPerf ? 512 : 1024}
        shadow-mapSize-height={isLowPerf ? 512 : 1024}
        shadow-bias={-0.0002}
      />
      {/* Warm Champagne Rim Light */}
      <pointLight
        ref={rimLightRef}
        position={[-3.2, 2.6, -2.6]}
        intensity={9}
        color="#c6a46a"
      />
      {/* Subtle Under-glow for exploded ingredients */}
      <pointLight position={[0, -1.2, 1.5]} intensity={3.5} color="#8e7250" />

      {/* Custom Studio Reflection Environment */}
      <Environment resolution={isLowPerf ? 128 : 256}>
        <Lightformer
          form="ring"
          intensity={2.4}
          color="#ffe3ba"
          scale={[6, 6, 1]}
          position={[0, 5, 0]}
          rotation={[Math.PI / 2, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.5}
          color="#c6a46a"
          scale={[4, 2, 1]}
          position={[-4, 2, -3]}
          target={[0, 0, 0]}
        />
        <Lightformer
          form="rect"
          intensity={1.1}
          color="#f5f0e8"
          scale={[3, 4, 1]}
          position={[4, 3, 2]}
          target={[0, 0, 0]}
        />
      </Environment>

      {/* Subtle candlelit atmospheric motes */}
      <Sparkles
        count={isLowPerf ? 18 : 42}
        scale={[5.5, 3.8, 5.5]}
        size={1.4}
        speed={0.22}
        opacity={0.32}
        color="#e9d6b5"
      />

      {!isLowPerf && (
        <ContactShadows
          position={[0, -0.45, 0]}
          opacity={0.55}
          scale={7}
          blur={2.4}
          far={3}
          color="#050403"
        />
      )}
    </>
  );
}

export function SignatureDishExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [dpr, setDpr] = useState<number>(1.5);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);

    // Check WebGL availability cleanly
    try {
      const canvas = document.createElement("canvas");
      const gl =
        canvas.getContext("webgl2") ||
        canvas.getContext("webgl") ||
        canvas.getContext("experimental-webgl");
      if (!gl) setWebglSupported(false);
    } catch {
      setWebglSupported(false);
    }

    return () => window.removeEventListener("resize", check);
  }, []);

  useEffect(() => {
    if (!containerRef.current) return;

    let lastStateUpdate = 0;
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        // Throttle React overlay re-renders to ~30fps while Three.js reads progressRef at 60-120fps
        const now = performance.now();
        if (now - lastStateUpdate > 28 || self.progress === 0 || self.progress === 1) {
          lastStateUpdate = now;
          setScrollProgress(self.progress);
        }
      },
    });

    return () => {
      trigger.kill();
    };
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const scrollToBeat = (fraction: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const docTop = window.scrollY + rect.top;
    const scrollable = containerRef.current.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: docTop + scrollable * fraction,
      behavior: "smooth",
    });
  };

  // Compute opacity/transform for each of the 5 storytelling beats
  const getBeatOpacity = (start: number, end: number) => {
    const fade = 0.035;
    if (scrollProgress < start - fade || scrollProgress > end + fade) return 0;
    if (scrollProgress < start + fade && start > 0) {
      return clamp01((scrollProgress - (start - fade)) / (fade * 2));
    }
    if (scrollProgress > end - fade && end < 1) {
      return clamp01((end + fade - scrollProgress) / (fade * 2));
    }
    return 1;
  };

  return (
    <section
      id="experience"
      ref={containerRef}
      className="relative h-[460vh] w-full bg-[#0B0A08]"
      aria-label="Signature 3D Culinary Storytelling Experience"
    >
      {/* Sticky Full-Screen 3D WebGL Stage */}
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Warm Radial Spotlight Atmospheric Gradient */}
        <div
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(198,164,106,0.13) 0%, rgba(28,24,19,0.45) 38%, rgba(11,10,8,0.98) 78%)",
          }}
        />

        {/* 3D Canvas or Graceful Fallback */}
        <div className="absolute inset-0 z-10">
          {webglSupported ? (
            <Canvas
              shadows={!isMobile}
              dpr={isMobile ? [1, 1.35] : [1, dpr]}
              camera={{ position: [0, 2.55, 4.85], fov: isMobile ? 44 : 36, near: 0.1, far: 40 }}
              gl={{
                antialias: true,
                powerPreference: "high-performance",
                toneMapping: THREE.ACESFilmicToneMapping,
                toneMappingExposure: 1.08,
              }}
            >
              <PerformanceMonitor
                onDecline={() => setDpr(1)}
                onIncline={() => setDpr(1.75)}
              />
              <fog attach="fog" args={["#0b0a08", 7, 16]} />
              <DishCameraAndLights progressRef={progressRef} isLowPerf={isMobile} />
              <DishModel progressRef={progressRef} isLowPerf={isMobile} />
            </Canvas>
          ) : (
            <div className="relative h-full w-full flex items-center justify-center">
              <Image
                src="/images/dish-main.jpg"
                alt="Maison Étoile Signature Dish"
                fill
                className="object-cover opacity-70"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0A08] via-[#0B0A08]/40 to-[#0B0A08]" />
            </div>
          )}
        </div>

        {/* Vignette for editorial contrast */}
        <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-b from-[#0B0A08]/75 via-transparent to-[#0B0A08]/85" />

        {/* Storytelling Overlays Synchronized to Scroll Progress */}
        <div className="pointer-events-none absolute inset-0 z-30 mx-auto max-w-7xl px-6 md:px-12">
          {/* BEAT 1: HERO / INTRO (0 - 15%) */}
          {(() => {
            const beat = STORY_BEATS[0];
            const op = getBeatOpacity(0, 0.15);
            return (
              <div
                style={{
                  opacity: op,
                  transform: `translateY(${(1 - op) * 20}px)`,
                  pointerEvents: op > 0.4 ? "auto" : "none",
                }}
                className="absolute inset-0 flex flex-col items-center justify-between py-24 md:py-28 text-center transition-opacity duration-150"
              >
                <div className="mt-4 md:mt-6">
                  <p className="mb-4 text-[10px] md:text-xs font-medium tracking-[0.34em] text-[#C6A46A] uppercase">
                    {beat.label}
                  </p>
                  <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] font-light tracking-[-0.02em] leading-[0.95] text-[#F5F0E8]">
                    {beat.headline}
                  </h1>
                </div>

                <div className="max-w-xl space-y-5">
                  <p className="font-serif text-xl sm:text-2xl md:text-3xl italic text-[#E9D6B5]">
                    {beat.subtitle}
                  </p>
                  <p className="text-xs sm:text-sm tracking-[0.14em] uppercase text-[#B8AA96]">
                    {beat.supporting}
                  </p>

                  <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
                    <button
                      onClick={() => scrollToBeat(0.24)}
                      className="group inline-flex items-center gap-2.5 bg-[#C6A46A] px-7 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#0B0A08] transition-all duration-300 hover:bg-[#E9D6B5]"
                    >
                      Discover the Experience
                      <ArrowDown className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
                    </button>
                    <button
                      onClick={() => scrollToSection("reservations")}
                      className="border border-[#C6A46A]/65 bg-[#0B0A08]/45 px-7 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#F5F0E8] backdrop-blur-sm transition-all duration-300 hover:border-[#C6A46A] hover:bg-[#C6A46A]/15"
                    >
                      Reserve a Table
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* BEAT 2: THE ART OF INGREDIENTS (15 - 40%) */}
          {(() => {
            const beat = STORY_BEATS[1];
            const op = getBeatOpacity(0.16, 0.39);
            return (
              <div
                style={{
                  opacity: op,
                  transform: `translateY(${(1 - op) * 28}px)`,
                }}
                className="absolute inset-0 flex items-center"
              >
                <div className="max-w-md md:max-w-lg rounded-sm bg-gradient-to-r from-[#0B0A08]/85 via-[#0B0A08]/60 to-transparent p-6 md:p-8 backdrop-blur-[2px]">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="h-px w-8 bg-[#C6A46A]" />
                    <span className="text-[11px] font-medium tracking-[0.28em] text-[#C6A46A] uppercase">
                      {beat.label}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light leading-[1.06] tracking-[-0.015em] text-[#F5F0E8]">
                    {beat.headline}
                  </h2>
                  <p className="mt-5 text-sm md:text-base leading-relaxed text-[#B8AA96]">
                    {beat.supporting}
                  </p>
                  <div className="mt-6 flex flex-wrap gap-2 text-[10px] tracking-[0.2em] uppercase text-[#E9D6B5]/85">
                    <span className="border border-[#C6A46A]/30 px-3 py-1">Hokkaido Scallop</span>
                    <span className="border border-[#C6A46A]/30 px-3 py-1">Périgord Truffle</span>
                    <span className="border border-[#C6A46A]/30 px-3 py-1">Oscietra Caviar</span>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* BEAT 3: THE CULINARY CRAFT (40 - 65%) */}
          {(() => {
            const beat = STORY_BEATS[2];
            const op = getBeatOpacity(0.41, 0.64);
            return (
              <div
                style={{
                  opacity: op,
                  transform: `translateY(${(1 - op) * 28}px)`,
                }}
                className="absolute inset-0 flex items-center justify-end"
              >
                <div className="max-w-md md:max-w-lg rounded-sm bg-gradient-to-l from-[#0B0A08]/88 via-[#0B0A08]/65 to-transparent p-6 md:p-8 backdrop-blur-[2px]">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="h-px w-8 bg-[#C6A46A]" />
                    <span className="text-[11px] font-medium tracking-[0.28em] text-[#C6A46A] uppercase">
                      {beat.label}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light leading-[1.06] tracking-[-0.015em] text-[#F5F0E8]">
                    {beat.headline}
                  </h2>
                  <ul className="mt-6 space-y-3.5 border-l border-[#C6A46A]/40 pl-5">
                    {beat.points?.map((point, idx) => (
                      <li
                        key={idx}
                        className="text-sm md:text-base leading-relaxed text-[#E9D6B5]/90"
                      >
                        {point}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })()}

          {/* BEAT 4: THE ART OF PRESENTATION (65 - 85%) */}
          {(() => {
            const beat = STORY_BEATS[3];
            const op = getBeatOpacity(0.66, 0.84);
            return (
              <div
                style={{
                  opacity: op,
                  transform: `translateY(${(1 - op) * 28}px)`,
                }}
                className="absolute inset-0 flex items-end pb-20 md:items-center md:pb-0"
              >
                <div className="max-w-md md:max-w-lg rounded-sm bg-gradient-to-r from-[#0B0A08]/88 via-[#0B0A08]/65 to-transparent p-6 md:p-8 backdrop-blur-[2px]">
                  <div className="mb-4 flex items-center gap-3">
                    <span className="h-px w-8 bg-[#C6A46A]" />
                    <span className="text-[11px] font-medium tracking-[0.28em] text-[#C6A46A] uppercase">
                      {beat.label}
                    </span>
                  </div>
                  <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light leading-[1.06] tracking-[-0.015em] text-[#F5F0E8]">
                    {beat.headline}
                  </h2>
                  <p className="mt-5 text-sm md:text-base leading-relaxed text-[#B8AA96]">
                    {beat.supporting}
                  </p>
                </div>
              </div>
            );
          })()}

          {/* BEAT 5: REASSEMBLY & FINAL HERO (85 - 100%) */}
          {(() => {
            const beat = STORY_BEATS[4];
            const op = getBeatOpacity(0.86, 1.0);
            return (
              <div
                style={{
                  opacity: op,
                  transform: `translateY(${(1 - op) * 24}px)`,
                  pointerEvents: op > 0.4 ? "auto" : "none",
                }}
                className="absolute inset-0 flex flex-col items-center justify-end pb-16 md:pb-20 text-center"
              >
                <div className="max-w-2xl rounded-sm bg-gradient-to-t from-[#0B0A08]/90 via-[#0B0A08]/65 to-transparent px-6 py-6 backdrop-blur-[2px]">
                  <p className="mb-3 inline-flex items-center gap-2 text-[11px] font-medium tracking-[0.28em] text-[#C6A46A] uppercase">
                    <SparklesIcon className="h-3.5 w-3.5" />
                    {beat.label}
                  </p>
                  <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light tracking-[-0.015em] text-[#F5F0E8]">
                    {beat.headline}
                  </h2>
                  <p className="mx-auto mt-3 max-w-lg text-sm md:text-base text-[#B8AA96]">
                    {beat.supporting}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
                    <button
                      onClick={() => scrollToSection("reservations")}
                      className="bg-[#C6A46A] px-7 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#0B0A08] transition-all duration-300 hover:bg-[#E9D6B5]"
                    >
                      Reserve Your Table
                    </button>
                    <button
                      onClick={() => scrollToSection("menu")}
                      className="border border-[#C6A46A]/65 bg-[#0B0A08]/55 px-7 py-3.5 text-xs font-medium tracking-[0.2em] uppercase text-[#F5F0E8] transition-all duration-300 hover:border-[#C6A46A] hover:bg-[#C6A46A]/15"
                    >
                      Explore Our Menu
                    </button>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Right-Edge Minimalist 5-Act Culinary Scroll Rail */}
        <div className="absolute right-4 md:right-8 top-1/2 z-30 hidden -translate-y-1/2 sm:flex flex-col items-end gap-4">
          {STORY_BEATS.map((beat, idx) => {
            const mid = (beat.range[0] + beat.range[1]) / 2;
            const active =
              scrollProgress >= beat.range[0] &&
              (idx === STORY_BEATS.length - 1
                ? scrollProgress <= 1
                : scrollProgress < beat.range[1]);
            return (
              <button
                key={beat.id}
                onClick={() => scrollToBeat(mid)}
                aria-label={`Jump to ${beat.label}`}
                className="group flex items-center gap-3 text-right"
              >
                <span
                  className={`text-[10px] tracking-[0.22em] uppercase transition-all duration-300 ${
                    active
                      ? "opacity-100 text-[#E9D6B5]"
                      : "opacity-0 group-hover:opacity-75 text-[#B8AA96]"
                  }`}
                >
                  0{idx + 1}
                </span>
                <span
                  className={`block h-px transition-all duration-300 ${
                    active ? "w-8 bg-[#C6A46A]" : "w-3 bg-[#B8AA96]/40 group-hover:w-5"
                  }`}
                />
              </button>
            );
          })}
        </div>

        {/* Subtle Scroll Indicator at top */}
        <div
          style={{ opacity: scrollProgress < 0.06 ? 1 : 0 }}
          className="pointer-events-none absolute bottom-5 left-1/2 z-30 -translate-x-1/2 transition-opacity duration-500"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-[9px] tracking-[0.3em] uppercase text-[#B8AA96]/80">
              Scroll to Unveil
            </span>
            <div className="h-7 w-px bg-gradient-to-b from-[#C6A46A] to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

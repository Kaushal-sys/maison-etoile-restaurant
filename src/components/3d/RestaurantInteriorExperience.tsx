"use client";

import React, { useEffect, useRef, useState } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { InteriorScene } from "./InteriorScene";

gsap.registerPlugin(ScrollTrigger);

function lerp(a: number, b: number, t: number) {
  return a + (b - a) * t;
}

function InteriorCameraRig({
  progressRef,
  isLowPerf,
}: {
  progressRef: React.MutableRefObject<number>;
  isLowPerf: boolean;
}) {
  const { camera } = useThree();
  const targetLook = useRef(new THREE.Vector3(0, 1.5, 0));

  useFrame((_, delta) => {
    const p = progressRef.current;
    const speed = Math.min(1, delta * 5.0);

    let cx = 0;
    let cy = 1.68;
    let cz = 10.6;
    let lx = 0;
    let ly = 1.45;
    let lz = -2;

    if (p < 0.25) {
      // Phase 1: Outside entrance -> glide smoothly through parted bronze & glass doors
      const t = p / 0.25;
      cx = lerp(0.0, 0.25, t);
      cy = lerp(1.75, 1.62, t);
      cz = lerp(10.8, 5.2, t);
      lx = lerp(0, -0.35, t);
      ly = lerp(1.65, 1.35, t);
      lz = lerp(2.0, -2.5, t);
    } else if (p < 0.6) {
      // Phase 2: Travel down central aisle passing candlelit marble tables
      const t = (p - 0.25) / 0.35;
      cx = lerp(0.25, -1.25, t);
      cy = lerp(1.62, 1.32, t);
      cz = lerp(5.2, 0.9, t);
      lx = lerp(-0.35, -2.55, t);
      ly = lerp(1.35, 0.98, t);
      lz = lerp(-2.5, -0.8, t);
    } else if (p < 0.82) {
      // Phase 3: Intimate focus on candlelit table, crystal glassware, then pan toward open kitchen
      const t = (p - 0.6) / 0.22;
      cx = lerp(-1.25, 0.1, t);
      cy = lerp(1.32, 1.95, t);
      cz = lerp(0.9, 2.8, t);
      lx = lerp(-2.55, 0.0, t);
      ly = lerp(0.98, 1.55, t);
      lz = lerp(-0.8, -8.5, t);
    } else {
      // Phase 4: Wide cinematic reveal of the entire dining room & warm open kitchen
      const t = (p - 0.82) / 0.18;
      cx = lerp(0.1, 0.0, t);
      cy = lerp(1.95, 2.55, t);
      cz = lerp(2.8, 5.6, t);
      lx = 0;
      ly = lerp(1.55, 1.4, t);
      lz = lerp(-8.5, -7.0, t);
    }

    camera.position.x = lerp(camera.position.x, cx, speed);
    camera.position.y = lerp(camera.position.y, cy, speed);
    camera.position.z = lerp(camera.position.z, cz, speed);

    targetLook.current.x = lerp(targetLook.current.x, lx, speed);
    targetLook.current.y = lerp(targetLook.current.y, ly, speed);
    targetLook.current.z = lerp(targetLook.current.z, lz, speed);
    camera.lookAt(targetLook.current);
  });

  return (
    <>
      <ambientLight intensity={0.35} color="#f5dec0" />
      <directionalLight position={[0, 4.5, 8]} intensity={0.65} color="#ffdfb8" />
      <Environment resolution={isLowPerf ? 64 : 128}>
        <Lightformer
          form="rect"
          intensity={1.3}
          color="#ffcf8a"
          scale={[10, 2, 1]}
          position={[0, 4.5, -4]}
          rotation={[Math.PI / 2, 0, 0]}
        />
      </Environment>
      <Sparkles
        count={isLowPerf ? 12 : 30}
        scale={[12, 4, 16]}
        size={1.2}
        speed={0.14}
        opacity={0.22}
        color="#ffdba1"
      />
    </>
  );
}

export function RestaurantInteriorExperience() {
  const containerRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef(0);
  const [progress, setProgress] = useState(0);
  const [isMobile, setIsMobile] = useState(false);
  const [webglSupported, setWebglSupported] = useState(true);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);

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
    let last = 0;
    const trigger = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const now = performance.now();
        if (now - last > 30 || self.progress === 0 || self.progress === 1) {
          last = now;
          setProgress(self.progress);
        }
      },
    });
    return () => trigger.kill();
  }, []);

  const chapterLabel =
    progress < 0.25
      ? "THE ARRIVAL — PLACE VENDÔME"
      : progress < 0.6
      ? "THE MAIN SALON"
      : progress < 0.82
      ? "CANDLELIT INTIMACY"
      : "THE OPEN HEARTH & DINING ROOM";

  return (
    <section
      id="atmosphere"
      ref={containerRef}
      className="relative h-[300vh] w-full bg-[#0B0A08]"
      aria-label="3D Architectural Restaurant Interior Walkthrough"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {webglSupported ? (
          <Canvas
            shadows={!isMobile}
            dpr={isMobile ? [1, 1.25] : [1, 1.65]}
            camera={{ position: [0, 1.75, 10.8], fov: isMobile ? 54 : 46, near: 0.1, far: 45 }}
            gl={{
              antialias: true,
              powerPreference: "high-performance",
              toneMapping: THREE.ACESFilmicToneMapping,
              toneMappingExposure: 1.15,
            }}
          >
            <fog attach="fog" args={["#0b0a08", 8, 24]} />
            <InteriorCameraRig progressRef={progressRef} isLowPerf={isMobile} />
            <InteriorScene isLowPerf={isMobile} />
          </Canvas>
        ) : (
          <div className="relative h-full w-full">
            <Image
              src="/images/interior-dining.jpg"
              alt="Maison Étoile Dining Room Interior"
              fill
              className="object-cover"
            />
          </div>
        )}

        {/* Cinematic Gradient Framing */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0A08] via-[#0B0A08]/20 to-[#0B0A08]/80" />

        {/* Editorial Architectural Copy Overlay */}
        <div className="pointer-events-none absolute inset-0 z-20 mx-auto flex max-w-7xl flex-col justify-between px-6 py-24 md:px-12 md:py-28">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="h-px w-8 bg-[#C6A46A]" />
              <span className="text-[11px] font-medium tracking-[0.28em] uppercase text-[#C6A46A]">
                {chapterLabel}
              </span>
            </div>
            <span className="hidden sm:inline-block text-[10px] tracking-[0.26em] uppercase text-[#B8AA96]">
              ARCHITECTURAL WALKTHROUGH — {Math.round(progress * 100)}%
            </span>
          </div>

          <div className="max-w-2xl">
            <h2 className="font-serif text-4xl sm:text-5xl md:text-6xl font-light leading-[1.05] tracking-[-0.015em] text-[#F5F0E8]">
              An atmosphere designed to inspire.
            </h2>
            <p className="mt-5 max-w-xl text-sm md:text-base leading-relaxed text-[#E9D6B5]/85">
              Thoughtfully designed spaces, intimate surroundings, and exceptional
              hospitality create the perfect setting for life&apos;s most memorable
              moments.
            </p>
            {/* Subtle progress bar */}
            <div className="mt-7 h-px w-56 bg-[#B8AA96]/25 overflow-hidden">
              <div
                className="h-full bg-[#C6A46A] transition-all duration-100"
                style={{ width: `${Math.max(6, progress * 100)}%` }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

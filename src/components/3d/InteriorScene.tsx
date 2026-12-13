"use client";

import React, { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { getMarbleTextures, getWalnutWoodTextures } from "./proceduralTextures";

interface InteriorSceneProps {
  isLowPerf?: boolean;
}

function Candle({ position, index }: { position: [number, number, number]; index: number }) {
  const flameRef = useRef<THREE.Mesh>(null);
  const lightRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime * 3.8 + index * 1.9;
    const flicker = Math.sin(t) * 0.08 + Math.cos(t * 2.3) * 0.05;
    if (flameRef.current) {
      flameRef.current.scale.set(1 + flicker * 0.4, 1 + flicker * 1.1, 1 + flicker * 0.4);
      flameRef.current.rotation.z = flicker * 0.6;
    }
    if (lightRef.current) {
      lightRef.current.intensity = 1.15 + flicker * 0.55;
    }
  });

  return (
    <group position={position}>
      {/* Brass Candle Holder Base */}
      <mesh position={[0, 0.015, 0]}>
        <cylinderGeometry args={[0.042, 0.05, 0.03, 14]} />
        <meshStandardMaterial color="#b38c52" metalness={0.88} roughness={0.28} />
      </mesh>
      {/* Beeswax Pillar */}
      <mesh position={[0, 0.075, 0]}>
        <cylinderGeometry args={[0.025, 0.027, 0.1, 12]} />
        <meshStandardMaterial color="#f2e6cf" roughness={0.65} />
      </mesh>
      {/* Warm Flame */}
      <mesh ref={flameRef} position={[0, 0.145, 0]}>
        <coneGeometry args={[0.014, 0.042, 8]} />
        <meshBasicMaterial color="#ffcf78" />
      </mesh>
      {/* Smoked Glass Hurricane Sleeve */}
      <mesh position={[0, 0.11, 0]}>
        <cylinderGeometry args={[0.048, 0.048, 0.19, 16, 1, true]} />
        <meshPhysicalMaterial
          color="#ffe3b3"
          transparent
          opacity={0.22}
          roughness={0.08}
          metalness={0.05}
          side={THREE.DoubleSide}
        />
      </mesh>
      <pointLight
        ref={lightRef}
        position={[0, 0.19, 0]}
        intensity={1.15}
        distance={3.2}
        decay={2}
        color="#ffb866"
      />
    </group>
  );
}

function WineGlass({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      {/* Foot */}
      <mesh position={[0, 0.004, 0]}>
        <cylinderGeometry args={[0.035, 0.038, 0.006, 14]} />
        <meshPhysicalMaterial color="#f8f5ef" roughness={0.05} transparent opacity={0.45} />
      </mesh>
      {/* Stem */}
      <mesh position={[0, 0.07, 0]}>
        <cylinderGeometry args={[0.004, 0.005, 0.13, 8]} />
        <meshPhysicalMaterial color="#f8f5ef" roughness={0.05} transparent opacity={0.45} />
      </mesh>
      {/* Bowl */}
      <mesh position={[0, 0.175, 0]}>
        <cylinderGeometry args={[0.042, 0.02, 0.095, 14, 1, true]} />
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.04}
          transparent
          opacity={0.34}
          side={THREE.DoubleSide}
        />
      </mesh>
      {/* Subtle Cabernet inside bowl */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.032, 0.022, 0.032, 12]} />
        <meshStandardMaterial color="#3c0c14" roughness={0.12} />
      </mesh>
    </group>
  );
}

function DiningChair({
  position,
  rotationY,
}: {
  position: [number, number, number];
  rotationY: number;
}) {
  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      {/* Walnut Legs */}
      {[
        [-0.2, 0.22, -0.2],
        [0.2, 0.22, -0.2],
        [-0.2, 0.22, 0.2],
        [0.2, 0.22, 0.2],
      ].map((leg, idx) => (
        <mesh key={idx} position={leg as [number, number, number]} castShadow>
          <cylinderGeometry args={[0.022, 0.015, 0.44, 8]} />
          <meshStandardMaterial color="#2a1d14" roughness={0.55} />
        </mesh>
      ))}
      {/* Upholstered Warm Bouclé Seat Cushion */}
      <mesh position={[0, 0.46, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.26, 0.25, 0.07, 20]} />
        <meshStandardMaterial color="#d8cbb8" roughness={0.92} />
      </mesh>
      {/* Curved Backrest */}
      <mesh position={[0, 0.67, -0.2]} rotation={[0.08, 0, 0]} castShadow>
        <cylinderGeometry args={[0.27, 0.27, 0.26, 20, 1, true, -Math.PI * 0.45, Math.PI * 0.9]} />
        <meshStandardMaterial color="#cfc1ac" roughness={0.9} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function DiningTableSet({
  position,
  index,
  marbleTex,
  isLowPerf,
}: {
  position: [number, number, number];
  index: number;
  marbleTex: ReturnType<typeof getMarbleTextures>;
  isLowPerf: boolean;
}) {
  return (
    <group position={position}>
      {/* Brushed Bronze Pedestal Base */}
      <mesh position={[0, 0.02, 0]} receiveShadow>
        <cylinderGeometry args={[0.32, 0.36, 0.04, 24]} />
        <meshStandardMaterial color="#8e7250" metalness={0.85} roughness={0.3} />
      </mesh>
      <mesh position={[0, 0.37, 0]} castShadow>
        <cylinderGeometry args={[0.055, 0.075, 0.68, 16]} />
        <meshStandardMaterial color="#6e563a" metalness={0.82} roughness={0.34} />
      </mesh>

      {/* Nero Marquina Veined Marble Tabletop */}
      <mesh position={[0, 0.74, 0]} castShadow receiveShadow>
        <cylinderGeometry args={[0.72, 0.72, 0.045, 36]} />
        <meshPhysicalMaterial
          map={marbleTex.map}
          roughnessMap={marbleTex.roughnessMap}
          roughness={0.18}
          metalness={0.06}
          clearcoat={0.7}
          clearcoatRoughness={0.14}
        />
      </mesh>
      {/* Champagne Brass Tabletop Trim Ring */}
      <mesh position={[0, 0.74, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.722, 0.01, 10, 48]} />
        <meshStandardMaterial color="#c6a46a" metalness={0.9} roughness={0.22} />
      </mesh>

      {/* Sculptural Alabaster & Brass Pendant Lamp Overhead */}
      <group position={[0, 2.35, 0]}>
        <mesh position={[0, 1.35, 0]}>
          <cylinderGeometry args={[0.008, 0.008, 2.7, 6]} />
          <meshStandardMaterial color="#8e7250" metalness={0.9} roughness={0.25} />
        </mesh>
        <mesh position={[0, 0.08, 0]}>
          <cylinderGeometry args={[0.06, 0.22, 0.14, 20]} />
          <meshStandardMaterial color="#b38c52" metalness={0.88} roughness={0.26} />
        </mesh>
        <mesh position={[0, -0.02, 0]}>
          <sphereGeometry args={[0.16, 18, 14]} />
          <meshStandardMaterial
            color="#fff0d4"
            emissive="#ffca7a"
            emissiveIntensity={1.6}
            roughness={0.25}
          />
        </mesh>
        {!isLowPerf && (
          <pointLight
            position={[0, -0.15, 0]}
            intensity={2.6}
            distance={5.5}
            decay={2}
            color="#ffd199"
          />
        )}
      </group>

      {/* Tabletop Fine Dining Setting: Charger Plates, Napkins, Wine Glasses, Candle */}
      <Candle position={[0, 0.765, 0]} index={index} />

      <mesh position={[-0.36, 0.768, 0]} receiveShadow>
        <cylinderGeometry args={[0.16, 0.14, 0.012, 24]} />
        <meshStandardMaterial color="#241f1b" roughness={0.45} metalness={0.15} />
      </mesh>
      <mesh position={[0.36, 0.768, 0]} receiveShadow>
        <cylinderGeometry args={[0.16, 0.14, 0.012, 24]} />
        <meshStandardMaterial color="#241f1b" roughness={0.45} metalness={0.15} />
      </mesh>

      <WineGlass position={[-0.24, 0.765, 0.22]} />
      <WineGlass position={[0.24, 0.765, -0.22]} />

      {/* Two Curved Dining Chairs */}
      <DiningChair position={[-0.95, 0, 0]} rotationY={Math.PI / 2} />
      <DiningChair position={[0.95, 0, 0]} rotationY={-Math.PI / 2} />
    </group>
  );
}

export function InteriorScene({ isLowPerf = false }: InteriorSceneProps) {
  const marbleTex = useMemo(() => getMarbleTextures(), []);
  const walnutTex = useMemo(() => getWalnutWoodTextures(), []);

  const tablePositions: [number, number, number][] = useMemo(
    () => [
      [-2.85, 0, 3.2],
      [2.85, 0, 2.9],
      [-2.95, 0, -0.8],
      [2.95, 0, -1.1],
      [-2.75, 0, -4.6],
      [2.75, 0, -4.7],
    ],
    []
  );

  return (
    <group>
      {/* ARCHITECTURAL FLOOR (SMOKED HERRINGBONE WALNUT + CENTRAL TRAVERTINE RUNNER) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -1]} receiveShadow>
        <planeGeometry args={[16, 26]} />
        <meshStandardMaterial
          map={walnutTex.map}
          roughnessMap={walnutTex.roughnessMap}
          bumpMap={walnutTex.bumpMap}
          bumpScale={0.01}
          roughness={0.42}
          metalness={0.06}
        />
      </mesh>

      {/* Central Honed Stone Aisle Strip */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.005, -0.5]} receiveShadow>
        <planeGeometry args={[2.1, 22]} />
        <meshStandardMaterial color="#25201b" roughness={0.58} metalness={0.08} />
      </mesh>

      {/* COFFERED DARK CEILING */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, 4.9, -1]}>
        <planeGeometry args={[16, 26]} />
        <meshStandardMaterial color="#120f0c" roughness={0.85} />
      </mesh>

      {/* Architectural Ceiling Beams */}
      {[-6.5, -2.5, 1.5, 5.5].map((zPos, i) => (
        <mesh key={i} position={[0, 4.78, zPos]}>
          <boxGeometry args={[15.5, 0.24, 0.35]} />
          <meshStandardMaterial color="#1b1510" roughness={0.65} />
        </mesh>
      ))}

      {/* LEFT & RIGHT FLUTED WALNUT WALLS WITH RECESSED GOLD COVE LIGHTING */}
      {[-7.4, 7.4].map((xPos, sideIdx) => (
        <group key={sideIdx} position={[xPos, 2.45, -1]}>
          <mesh>
            <boxGeometry args={[0.25, 4.9, 24]} />
            <meshStandardMaterial color="#1b140f" roughness={0.68} />
          </mesh>
          {/* Fluted Vertical Pilasters */}
          {[-8, -5, -2, 1, 4, 7].map((zOff, pIdx) => (
            <mesh key={pIdx} position={[sideIdx === 0 ? 0.16 : -0.16, 0, zOff]}>
              <boxGeometry args={[0.14, 4.9, 0.32]} />
              <meshStandardMaterial color="#271c14" roughness={0.55} />
            </mesh>
          ))}
          {/* Warm Recessed Ceiling Cove Glow Strip */}
          <mesh position={[sideIdx === 0 ? 0.2 : -0.2, 2.28, 0]}>
            <boxGeometry args={[0.05, 0.05, 22]} />
            <meshBasicMaterial color="#e7bc74" />
          </mesh>
        </group>
      ))}

      {/* ENTRANCE PORTAL FACADE (Z = +7.2) */}
      <group position={[0, 2.45, 7.2]}>
        {/* Left & Right Entrance Wall Piers */}
        <mesh position={[-4.6, 0, 0]}>
          <boxGeometry args={[6.2, 4.9, 0.45]} />
          <meshStandardMaterial color="#161310" roughness={0.7} />
        </mesh>
        <mesh position={[4.6, 0, 0]}>
          <boxGeometry args={[6.2, 4.9, 0.45]} />
          <meshStandardMaterial color="#161310" roughness={0.7} />
        </mesh>
        {/* Transom Header */}
        <mesh position={[0, 1.85, 0]}>
          <boxGeometry args={[3.2, 1.2, 0.45]} />
          <meshStandardMaterial color="#161310" roughness={0.7} />
        </mesh>

        {/* Aged Bronze Portal Frame */}
        <mesh position={[-1.5, -0.5, 0]}>
          <boxGeometry args={[0.12, 3.8, 0.52]} />
          <meshStandardMaterial color="#9c7b4c" metalness={0.86} roughness={0.28} />
        </mesh>
        <mesh position={[1.5, -0.5, 0]}>
          <boxGeometry args={[0.12, 3.8, 0.52]} />
          <meshStandardMaterial color="#9c7b4c" metalness={0.86} roughness={0.28} />
        </mesh>
        <mesh position={[0, 1.28, 0]}>
          <boxGeometry args={[3.1, 0.12, 0.52]} />
          <meshStandardMaterial color="#9c7b4c" metalness={0.86} roughness={0.28} />
        </mesh>

        {/* Parted Smoked-Glass & Bronze Doors welcoming guest inside */}
        <group position={[-1.42, -0.55, 0]} rotation={[0, 0.85, 0]}>
          <mesh position={[0.68, 0, 0]}>
            <boxGeometry args={[1.35, 3.65, 0.06]} />
            <meshPhysicalMaterial
              color="#28211b"
              transparent
              opacity={0.38}
              roughness={0.12}
              metalness={0.2}
            />
          </mesh>
        </group>
        <group position={[1.42, -0.55, 0]} rotation={[0, -0.85, 0]}>
          <mesh position={[-0.68, 0, 0]}>
            <boxGeometry args={[1.35, 3.65, 0.06]} />
            <meshPhysicalMaterial
              color="#28211b"
              transparent
              opacity={0.38}
              roughness={0.12}
              metalness={0.2}
            />
          </mesh>
        </group>

        {/* Exterior Warm Sconces */}
        <pointLight position={[-1.9, 1.2, 0.9]} intensity={3.2} distance={6} color="#ffbe73" />
        <pointLight position={[1.9, 1.2, 0.9]} intensity={3.2} distance={6} color="#ffbe73" />
      </group>

      {/* SIX MARBLE DINING TABLE SETTINGS */}
      {tablePositions.map((pos, idx) => (
        <DiningTableSet
          key={idx}
          position={pos}
          index={idx}
          marbleTex={marbleTex}
          isLowPerf={isLowPerf}
        />
      ))}

      {/* SOPHISTICATED OPEN KITCHEN PASS & WINE CELLAR BACKDROP (Z = -9.5) */}
      <group position={[0, 0, -9.5]}>
        {/* Back Architectural Wall */}
        <mesh position={[0, 2.45, -1.6]}>
          <boxGeometry args={[15.4, 4.9, 0.35]} />
          <meshStandardMaterial color="#171310" roughness={0.72} />
        </mesh>

        {/* Honed Travertine Chef's Pass Counter */}
        <mesh position={[0, 0.55, 0]} castShadow receiveShadow>
          <boxGeometry args={[7.4, 1.1, 1.15]} />
          <meshStandardMaterial color="#463d34" roughness={0.55} />
        </mesh>
        <mesh position={[0, 1.12, 0]} receiveShadow>
          <boxGeometry args={[7.6, 0.08, 1.28]} />
          <meshPhysicalMaterial
            map={marbleTex.map}
            roughness={0.22}
            clearcoat={0.6}
          />
        </mesh>

        {/* Glowing Copper Heat Lamps above the Pass */}
        {[-2.2, -0.75, 0.75, 2.2].map((xLamp, i) => (
          <group key={i} position={[xLamp, 2.55, 0]}>
            <mesh position={[0, 0.75, 0]}>
              <cylinderGeometry args={[0.01, 0.01, 1.5, 6]} />
              <meshStandardMaterial color="#b87b48" metalness={0.9} roughness={0.22} />
            </mesh>
            <mesh>
              <coneGeometry args={[0.18, 0.24, 18]} />
              <meshStandardMaterial color="#c2804a" metalness={0.88} roughness={0.2} />
            </mesh>
            <mesh position={[0, -0.06, 0]}>
              <sphereGeometry args={[0.07, 12, 10]} />
              <meshBasicMaterial color="#ffdca1" />
            </mesh>
          </group>
        ))}

        {/* Warm Open Kitchen Pass Area Lighting */}
        <pointLight position={[0, 2.35, 0.2]} intensity={12} distance={10} color="#ffc478" />
        <pointLight position={[-2.2, 2.2, -0.6]} intensity={7} distance={8} color="#ffae5c" />
        <pointLight position={[2.2, 2.2, -0.6]} intensity={7} distance={8} color="#ffae5c" />

        {/* Backlit Wine Alcove Niches Left & Right of the Kitchen */}
        {[-5.4, 5.4].map((xWine, wIdx) => (
          <group key={wIdx} position={[xWine, 2.3, -1.25]}>
            <mesh>
              <boxGeometry args={[2.3, 3.6, 0.28]} />
              <meshStandardMaterial color="#231b14" roughness={0.5} />
            </mesh>
            {/* Warm Gold Wine Backlighting Shelves */}
            {[-1.1, -0.35, 0.4, 1.15].map((yShelf, sIdx) => (
              <group key={sIdx} position={[0, yShelf, 0.16]}>
                <mesh>
                  <boxGeometry args={[2.0, 0.04, 0.2]} />
                  <meshStandardMaterial
                    color="#c6a46a"
                    emissive="#c6a46a"
                    emissiveIntensity={0.45}
                  />
                </mesh>
                {/* Silhouette Reserve Wine Bottles */}
                {[-0.7, -0.35, 0, 0.35, 0.7].map((bx, bIdx) => (
                  <mesh key={bIdx} position={[bx, 0.18, 0]}>
                    <cylinderGeometry args={[0.038, 0.042, 0.3, 10]} />
                    <meshStandardMaterial color="#1d2419" roughness={0.18} metalness={0.15} />
                  </mesh>
                ))}
              </group>
            ))}
          </group>
        ))}
      </group>
    </group>
  );
}

"use client";

import React, { useMemo, useRef } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import {
  getCeramicPlateTextures,
  getCoralTuileTextures,
  getScallopSearTextures,
  getTruffleTextures,
} from "./proceduralTextures";

interface DishModelProps {
  progressRef: React.MutableRefObject<number>;
  isLowPerf?: boolean;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function smoothstep(edge0: number, edge1: number, x: number) {
  const t = clamp01((x - edge0) / (edge1 - edge0));
  return t * t * (3 - 2 * t);
}

// Computes individual component explosion amount (0 = plated, 1 = peak exploded)
// Allows staggered cascading liftoff & reassembly!
function getStaggeredExplosion(progress: number, delayOffset: number): number {
  const liftStart = 0.14 + delayOffset * 0.09;
  const peakCenter = 0.52;
  const landEnd = 0.92 - (1 - delayOffset) * 0.08;

  if (progress <= liftStart) return 0;
  if (progress < peakCenter) {
    return smoothstep(liftStart, peakCenter, progress);
  }
  if (progress < landEnd) {
    return 1 - smoothstep(peakCenter, landEnd, progress);
  }
  return 0;
}

export function DishModel({ progressRef, isLowPerf = false }: DishModelProps) {
  const rootRef = useRef<THREE.Group>(null);
  const plateGroupRef = useRef<THREE.Group>(null);
  const sauceGroupRef = useRef<THREE.Group>(null);
  const pureeGroupRef = useRef<THREE.Group>(null);
  const scallopMainRef = useRef<THREE.Group>(null);
  const scallopLeftRef = useRef<THREE.Group>(null);
  const scallopRightRef = useRef<THREE.Group>(null);
  const vegGroupRef = useRef<THREE.Group>(null);
  const truffleGroupRef = useRef<THREE.Group>(null);
  const caviarGroupRef = useRef<THREE.Group>(null);
  const tuileGroupRef = useRef<THREE.Group>(null);
  const garnishGroupRef = useRef<THREE.Group>(null);

  const { pointer } = useThree();

  const plateTextures = useMemo(() => getCeramicPlateTextures(), []);
  const scallopTextures = useMemo(() => getScallopSearTextures(), []);
  const truffleTextures = useMemo(() => getTruffleTextures(), []);
  const tuileTextures = useMemo(() => getCoralTuileTextures(), []);

  // Custom Lathed Handcrafted Ceramic Plate Geometry
  const plateGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.14),
      new THREE.Vector2(1.05, -0.14),
      new THREE.Vector2(1.12, -0.22), // subtle foot ring
      new THREE.Vector2(1.22, -0.22),
      new THREE.Vector2(1.32, -0.11),
      new THREE.Vector2(1.92, -0.02),
      new THREE.Vector2(2.42, 0.14),
      new THREE.Vector2(2.58, 0.21), // sculpted organic lip
      new THREE.Vector2(2.61, 0.25),
      new THREE.Vector2(2.54, 0.27),
      new THREE.Vector2(2.38, 0.19),
      new THREE.Vector2(1.82, 0.03),
      new THREE.Vector2(1.25, -0.03),
      new THREE.Vector2(0.0, -0.035),
    ];
    return new THREE.LatheGeometry(pts, isLowPerf ? 48 : 80);
  }, [isLowPerf]);

  // Scallop geometry: subtly flared organic cylinder with slightly rounded sear rims
  const scallopSideGeometry = useMemo(() => {
    const pts = [
      new THREE.Vector2(0.0, -0.18),
      new THREE.Vector2(0.36, -0.18),
      new THREE.Vector2(0.41, -0.13),
      new THREE.Vector2(0.43, 0.0),
      new THREE.Vector2(0.41, 0.13),
      new THREE.Vector2(0.36, 0.18),
      new THREE.Vector2(0.0, 0.18),
    ];
    return new THREE.LatheGeometry(pts, isLowPerf ? 28 : 44);
  }, [isLowPerf]);

  // Sculpted Quenelle / Purée Cushion Geometry
  const pureeGeometry = useMemo(() => {
    const geom = new THREE.SphereGeometry(0.62, isLowPerf ? 24 : 40, isLowPerf ? 18 : 28);
    geom.scale(1.35, 0.22, 0.92);
    return geom;
  }, [isLowPerf]);

  // Curved Baby Leek & Heirloom Glazed Carrot geometries
  const leekCurveGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.75, 0, 0.18),
      new THREE.Vector3(-0.25, 0.06, 0.05),
      new THREE.Vector3(0.35, 0.09, -0.06),
      new THREE.Vector3(0.85, 0.04, -0.15),
    ]);
    return new THREE.TubeGeometry(curve, 24, 0.065, 14, false);
  }, []);

  const carrotCurveGeo = useMemo(() => {
    const curve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(-0.6, 0.02, -0.22),
      new THREE.Vector3(-0.1, 0.08, -0.12),
      new THREE.Vector3(0.45, 0.05, 0.04),
      new THREE.Vector3(0.78, 0.01, 0.12),
    ]);
    return new THREE.TubeGeometry(curve, 20, 0.046, 12, false);
  }, []);

  // Arched Saffron Coral Tuile
  const tuileGeometry = useMemo(() => {
    const geom = new THREE.PlaneGeometry(0.95, 0.56, 20, 12);
    const pos = geom.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i);
      const y = pos.getY(i);
      // Graceful architectural wave arch
      const z = Math.cos(x * 2.1) * 0.12 + Math.sin(y * 3.0) * 0.04;
      pos.setZ(i, z);
    }
    geom.computeVertexNormals();
    return geom;
  }, []);

  // Caviar Pearls positions on top of central scallop
  const caviarOffsets = useMemo(() => {
    const pts: [number, number, number][] = [];
    const rings = [
      { r: 0, count: 1, y: 0.035 },
      { r: 0.045, count: 6, y: 0.028 },
      { r: 0.09, count: 11, y: 0.016 },
      { r: 0.13, count: 13, y: 0.0 },
    ];
    rings.forEach((ring, ri) => {
      for (let i = 0; i < ring.count; i++) {
        const a = (i / ring.count) * Math.PI * 2 + ri * 0.4;
        pts.push([Math.cos(a) * ring.r, ring.y, Math.sin(a) * ring.r]);
      }
    });
    return pts;
  }, []);

  // Emerald herb oil droplets around beurre blanc pool
  const oilDroplets = useMemo(
    () => [
      { pos: [0.95, 0.01, 0.52] as [number, number, number], r: 0.055 },
      { pos: [1.14, 0.01, 0.22] as [number, number, number], r: 0.036 },
      { pos: [-0.88, 0.01, 0.64] as [number, number, number], r: 0.048 },
      { pos: [-1.08, 0.01, -0.35] as [number, number, number], r: 0.042 },
      { pos: [0.68, 0.01, -0.82] as [number, number, number], r: 0.052 },
      { pos: [-0.42, 0.01, -0.95] as [number, number, number], r: 0.032 },
      { pos: [0.22, 0.01, 1.02] as [number, number, number], r: 0.038 },
    ],
    []
  );

  // Microgreen stems & edible marigold petals
  const microgreens = useMemo(
    () => [
      { pos: [-0.28, 0.34, 0.28] as [number, number, number], rot: [0.3, 0.6, -0.2] as [number, number, number], color: "#4d7c3f" },
      { pos: [0.36, 0.33, -0.18] as [number, number, number], rot: [-0.25, 1.4, 0.25] as [number, number, number], color: "#5e8f48" },
      { pos: [-0.45, 0.28, -0.26] as [number, number, number], rot: [0.2, 2.5, -0.15] as [number, number, number], color: "#3d6b34" },
      { pos: [0.14, 0.36, 0.42] as [number, number, number], rot: [-0.35, 0.2, 0.15] as [number, number, number], color: "#689a50" },
    ],
    []
  );

  const petals = useMemo(
    () => [
      { pos: [0.46, 0.34, 0.22] as [number, number, number], rot: [0.4, 0.5, 0.2] as [number, number, number], color: "#e88f2a" },
      { pos: [-0.52, 0.32, 0.12] as [number, number, number], rot: [-0.3, 1.9, -0.25] as [number, number, number], color: "#d66b27" },
      { pos: [0.08, 0.38, -0.44] as [number, number, number], rot: [0.25, 2.7, 0.3] as [number, number, number], color: "#efb13b" },
    ],
    []
  );

  useFrame((state, delta) => {
    const p = progressRef.current;
    const t = state.clock.elapsedTime;
    const lerpSpeed = Math.min(1, delta * 6.5);

    // Subtle pointer parallax blended gently with scroll choreography
    const px = pointer.x * 0.08;
    const py = pointer.y * 0.05;

    if (rootRef.current) {
      // Gentle levitation when hero or final hero
      const floatY = Math.sin(t * 1.15) * 0.035;
      rootRef.current.position.y = THREE.MathUtils.lerp(rootRef.current.position.y, floatY, lerpSpeed);
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        px + p * Math.PI * 0.35,
        lerpSpeed * 0.7
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(rootRef.current.rotation.x, -py * 0.5, lerpSpeed);
    }

    // 1. Ceramic Plate drops slightly downward during peak explosion to frame ingredients
    const plateExp = getStaggeredExplosion(p, 0.0);
    if (plateGroupRef.current) {
      plateGroupRef.current.position.y = THREE.MathUtils.lerp(
        plateGroupRef.current.position.y,
        -plateExp * 0.65,
        lerpSpeed
      );
    }

    // 2. Sauce & Herb Oil ring expands gently & hovers just above plate
    const sauceExp = getStaggeredExplosion(p, 0.15);
    if (sauceGroupRef.current) {
      sauceGroupRef.current.position.y = THREE.MathUtils.lerp(
        sauceGroupRef.current.position.y,
        sauceExp * 0.12,
        lerpSpeed
      );
      const sScale = 1 + sauceExp * 0.14;
      sauceGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(sauceGroupRef.current.scale.x, sScale, lerpSpeed)
      );
      sauceGroupRef.current.rotation.y = sauceExp * 0.35;
    }

    // 3. Celeriac Purée Quenelle floats above sauce
    const pureeExp = getStaggeredExplosion(p, 0.28);
    if (pureeGroupRef.current) {
      pureeGroupRef.current.position.y = THREE.MathUtils.lerp(
        pureeGroupRef.current.position.y,
        pureeExp * 0.48,
        lerpSpeed
      );
      pureeGroupRef.current.rotation.y = pureeExp * -0.4;
    }

    // 4. Three Hokkaido Scallops separate horizontally & vertically with individual rotations
    const scallopExp = getStaggeredExplosion(p, 0.42);
    if (scallopMainRef.current) {
      scallopMainRef.current.position.set(
        THREE.MathUtils.lerp(scallopMainRef.current.position.x, 0.02 + scallopExp * 0.05, lerpSpeed),
        THREE.MathUtils.lerp(scallopMainRef.current.position.y, 0.22 + scallopExp * 1.05, lerpSpeed),
        THREE.MathUtils.lerp(scallopMainRef.current.position.z, 0.04 - scallopExp * 0.15, lerpSpeed)
      );
      scallopMainRef.current.rotation.x = scallopExp * 0.32 + Math.sin(t * 0.9) * scallopExp * 0.08;
      scallopMainRef.current.rotation.y = scallopExp * 1.1;
    }

    if (scallopLeftRef.current) {
      scallopLeftRef.current.position.set(
        THREE.MathUtils.lerp(scallopLeftRef.current.position.x, -0.58 - scallopExp * 0.65, lerpSpeed),
        THREE.MathUtils.lerp(scallopLeftRef.current.position.y, 0.17 + scallopExp * 0.85, lerpSpeed),
        THREE.MathUtils.lerp(scallopLeftRef.current.position.z, 0.32 + scallopExp * 0.38, lerpSpeed)
      );
      scallopLeftRef.current.rotation.z = scallopExp * 0.28;
      scallopLeftRef.current.rotation.y = -scallopExp * 1.25;
    }

    if (scallopRightRef.current) {
      scallopRightRef.current.position.set(
        THREE.MathUtils.lerp(scallopRightRef.current.position.x, 0.62 + scallopExp * 0.68, lerpSpeed),
        THREE.MathUtils.lerp(scallopRightRef.current.position.y, 0.17 + scallopExp * 0.92, lerpSpeed),
        THREE.MathUtils.lerp(scallopRightRef.current.position.z, -0.26 - scallopExp * 0.35, lerpSpeed)
      );
      scallopRightRef.current.rotation.z = -scallopExp * 0.26;
      scallopRightRef.current.rotation.y = scallopExp * 0.95;
    }

    // 5. Seasonal Vegetables (Charred Leek & Glazed Carrot) fan outward
    const vegExp = getStaggeredExplosion(p, 0.55);
    if (vegGroupRef.current) {
      vegGroupRef.current.position.y = THREE.MathUtils.lerp(
        vegGroupRef.current.position.y,
        0.11 + vegExp * 0.68,
        lerpSpeed
      );
      vegGroupRef.current.position.z = THREE.MathUtils.lerp(
        vegGroupRef.current.position.z,
        vegExp * 0.45,
        lerpSpeed
      );
      vegGroupRef.current.rotation.y = vegExp * 0.55;
      vegGroupRef.current.rotation.x = -vegExp * 0.18;
    }

    // 6. Périgord Black Truffle Shavings flutter higher in spiral formation
    const truffleExp = getStaggeredExplosion(p, 0.68);
    if (truffleGroupRef.current) {
      truffleGroupRef.current.position.y = THREE.MathUtils.lerp(
        truffleGroupRef.current.position.y,
        0.44 + truffleExp * 1.48,
        lerpSpeed
      );
      truffleGroupRef.current.rotation.y = truffleExp * 1.8;
      truffleGroupRef.current.rotation.z = Math.sin(t * 0.8) * truffleExp * 0.12;
    }

    // 7. Oscietra Caviar Crown rises into an orbital constellation
    const caviarExp = getStaggeredExplosion(p, 0.78);
    if (caviarGroupRef.current) {
      caviarGroupRef.current.position.y = THREE.MathUtils.lerp(
        caviarGroupRef.current.position.y,
        0.41 + caviarExp * 1.72,
        lerpSpeed
      );
      caviarGroupRef.current.rotation.y = -caviarExp * 2.2;
      const cavScale = 1 + caviarExp * 0.85;
      caviarGroupRef.current.scale.setScalar(
        THREE.MathUtils.lerp(caviarGroupRef.current.scale.x, cavScale, lerpSpeed)
      );
    }

    // 8. Saffron Coral Tuile arches gracefully overhead
    const tuileExp = getStaggeredExplosion(p, 0.86);
    if (tuileGroupRef.current) {
      tuileGroupRef.current.position.set(
        THREE.MathUtils.lerp(tuileGroupRef.current.position.x, 0.22 + tuileExp * 0.45, lerpSpeed),
        THREE.MathUtils.lerp(tuileGroupRef.current.position.y, 0.52 + tuileExp * 1.92, lerpSpeed),
        THREE.MathUtils.lerp(tuileGroupRef.current.position.z, -0.08 - tuileExp * 0.25, lerpSpeed)
      );
      tuileGroupRef.current.rotation.set(
        -0.38 - tuileExp * 0.22,
        0.35 + tuileExp * 0.9,
        0.15 + tuileExp * 0.25
      );
    }

    // 9. Microgreens & Edible Flowers float at the top of the culinary column
    const garnishExp = getStaggeredExplosion(p, 0.94);
    if (garnishGroupRef.current) {
      garnishGroupRef.current.position.y = THREE.MathUtils.lerp(
        garnishGroupRef.current.position.y,
        garnishExp * 2.1,
        lerpSpeed
      );
      garnishGroupRef.current.rotation.y = garnishExp * -1.1;
    }
  });

  return (
    <group ref={rootRef} position={[0, -0.15, 0]}>
      {/* HANDCRAFTED CERAMIC PLATE */}
      <group ref={plateGroupRef}>
        <mesh geometry={plateGeometry} receiveShadow castShadow>
          <meshStandardMaterial
            map={plateTextures.map}
            roughnessMap={plateTextures.roughnessMap}
            bumpMap={plateTextures.bumpMap}
            bumpScale={0.008}
            roughness={0.58}
            metalness={0.08}
          />
        </mesh>
        {/* Subtle Champagne-Gold Hand-Painted Inner Rim Ring */}
        <mesh position={[0, 0.032, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <ringGeometry args={[1.45, 1.475, 72]} />
          <meshStandardMaterial
            color="#c6a46a"
            metalness={0.85}
            roughness={0.28}
            transparent
            opacity={0.7}
          />
        </mesh>
      </group>

      {/* BEURRE BLANC VELOUTÉ & EMERALD HERB OIL POOL */}
      <group ref={sauceGroupRef} position={[0, -0.022, 0]}>
        {/* Velvety Champagne Beurre Blanc Pool */}
        <mesh receiveShadow rotation={[-Math.PI / 2, 0, 0]}>
          <circleGeometry args={[1.22, 48]} />
          <meshPhysicalMaterial
            color="#dfd0a8"
            roughness={0.14}
            metalness={0.02}
            clearcoat={0.9}
            clearcoatRoughness={0.1}
            reflectivity={0.6}
          />
        </mesh>

        {/* Emerald Chive Oil Droplets */}
        {oilDroplets.map((drop, i) => (
          <mesh
            key={i}
            position={[drop.pos[0], 0.008, drop.pos[2]]}
            scale={[1, 0.25, 1]}
          >
            <sphereGeometry args={[drop.r, 16, 12]} />
            <meshPhysicalMaterial
              color="#3a6b2c"
              roughness={0.06}
              clearcoat={1}
              transmission={0.2}
              thickness={0.1}
            />
          </mesh>
        ))}
      </group>

      {/* CELERIAC MOUSSELINE QUENELLE BASE */}
      <group ref={pureeGroupRef} position={[0, 0.05, 0]}>
        <mesh geometry={pureeGeometry} castShadow receiveShadow>
          <meshPhysicalMaterial
            color="#efe7d6"
            roughness={0.42}
            clearcoat={0.28}
            clearcoatRoughness={0.35}
          />
        </mesh>
      </group>

      {/* THREE SEARED HOKKAIDO SCALLOPS */}
      {/* Main Hero Scallop */}
      <group ref={scallopMainRef} position={[0.02, 0.22, 0.04]}>
        <mesh geometry={scallopSideGeometry} castShadow receiveShadow>
          <meshStandardMaterial
            color="#ede2ce"
            roughness={0.48}
            metalness={0.02}
          />
        </mesh>
        {/* Caramelized Top Maillard Sear Cap */}
        <mesh position={[0, 0.181, 0]} rotation={[-Math.PI / 2, 0, 0]} castShadow>
          <circleGeometry args={[0.365, 36]} />
          <meshPhysicalMaterial
            map={scallopTextures.map}
            bumpMap={scallopTextures.bumpMap}
            bumpScale={0.018}
            roughnessMap={scallopTextures.roughnessMap}
            roughness={0.28}
            clearcoat={0.55}
            clearcoatRoughness={0.22}
          />
        </mesh>
      </group>

      {/* Left Scallop */}
      <group ref={scallopLeftRef} position={[-0.58, 0.17, 0.32]} scale={0.86}>
        <mesh geometry={scallopSideGeometry} castShadow receiveShadow>
          <meshStandardMaterial color="#ede2ce" roughness={0.48} />
        </mesh>
        <mesh position={[0, 0.181, 0]} rotation={[-Math.PI / 2, 0, 0.8]} castShadow>
          <circleGeometry args={[0.365, 32]} />
          <meshPhysicalMaterial
            map={scallopTextures.map}
            bumpMap={scallopTextures.bumpMap}
            bumpScale={0.018}
            roughness={0.28}
            clearcoat={0.55}
          />
        </mesh>
      </group>

      {/* Right Scallop */}
      <group ref={scallopRightRef} position={[0.62, 0.17, -0.26]} scale={0.88}>
        <mesh geometry={scallopSideGeometry} castShadow receiveShadow>
          <meshStandardMaterial color="#ede2ce" roughness={0.48} />
        </mesh>
        <mesh position={[0, 0.181, 0]} rotation={[-Math.PI / 2, 0, -0.6]} castShadow>
          <circleGeometry args={[0.365, 32]} />
          <meshPhysicalMaterial
            map={scallopTextures.map}
            bumpMap={scallopTextures.bumpMap}
            bumpScale={0.018}
            roughness={0.28}
            clearcoat={0.55}
          />
        </mesh>
      </group>

      {/* CHARRED BABY LEEK & GLAZED HEIRLOOM CARROT */}
      <group ref={vegGroupRef} position={[0, 0.11, 0]}>
        <mesh geometry={leekCurveGeo} castShadow>
          <meshPhysicalMaterial
            color="#4b6b37"
            roughness={0.36}
            clearcoat={0.45}
            clearcoatRoughness={0.25}
          />
        </mesh>
        {/* Charred dark ember bands on baby leek */}
        <mesh position={[-0.25, 0.06, 0.05]} rotation={[0, 0.25, Math.PI / 2]}>
          <cylinderGeometry args={[0.068, 0.068, 0.09, 14]} />
          <meshStandardMaterial color="#1b1815" roughness={0.85} />
        </mesh>
        <mesh position={[0.35, 0.09, -0.06]} rotation={[0, 0.2, Math.PI / 2]}>
          <cylinderGeometry args={[0.068, 0.068, 0.08, 14]} />
          <meshStandardMaterial color="#231e19" roughness={0.82} />
        </mesh>

        {/* Glazed Heirloom Saffron Carrot */}
        <mesh geometry={carrotCurveGeo} castShadow>
          <meshPhysicalMaterial
            color="#d87028"
            roughness={0.22}
            clearcoat={0.75}
            clearcoatRoughness={0.14}
          />
        </mesh>
      </group>

      {/* PÉRIGORD BLACK TRUFFLE SHAVINGS */}
      <group ref={truffleGroupRef} position={[0, 0.44, 0]}>
        {[
          { pos: [-0.24, 0.0, 0.18] as [number, number, number], rot: [0.35, 0.4, 0.2] as [number, number, number], s: 1 },
          { pos: [0.28, 0.04, -0.14] as [number, number, number], rot: [-0.25, 1.3, -0.3] as [number, number, number], s: 0.9 },
          { pos: [-0.08, 0.06, -0.26] as [number, number, number], rot: [0.42, 2.2, 0.1] as [number, number, number], s: 0.85 },
          { pos: [0.45, -0.02, 0.26] as [number, number, number], rot: [-0.3, 0.8, 0.35] as [number, number, number], s: 0.78 },
        ].map((truffle, idx) => (
          <mesh
            key={idx}
            position={truffle.pos}
            rotation={truffle.rot}
            scale={[truffle.s, truffle.s, truffle.s]}
            castShadow
          >
            <cylinderGeometry args={[0.16, 0.16, 0.012, 16]} />
            <meshStandardMaterial
              map={truffleTextures.map}
              bumpMap={truffleTextures.bumpMap}
              bumpScale={0.012}
              roughness={0.62}
            />
          </mesh>
        ))}
      </group>

      {/* OSCIETRA CAVIAR CROWN */}
      <group ref={caviarGroupRef} position={[0.02, 0.41, 0.04]}>
        {caviarOffsets.map((offset, idx) => (
          <mesh key={idx} position={offset} castShadow>
            <sphereGeometry args={[0.022, 12, 10]} />
            <meshPhysicalMaterial
              color="#1b1814"
              roughness={0.08}
              metalness={0.35}
              clearcoat={1}
              clearcoatRoughness={0.05}
              reflectivity={0.95}
            />
          </mesh>
        ))}
      </group>

      {/* GOLDEN SAFFRON CORAL TUILE */}
      <group
        ref={tuileGroupRef}
        position={[0.22, 0.52, -0.08]}
        rotation={[-0.38, 0.35, 0.15]}
      >
        <mesh geometry={tuileGeometry} castShadow>
          <meshStandardMaterial
            map={tuileTextures.map}
            alphaMap={tuileTextures.alphaMap}
            transparent
            alphaTest={0.35}
            side={THREE.DoubleSide}
            roughness={0.45}
            metalness={0.05}
          />
        </mesh>
      </group>

      {/* MICROGREENS & EDIBLE MARIGOLD PETALS */}
      <group ref={garnishGroupRef}>
        {microgreens.map((leaf, i) => (
          <group key={`leaf-${i}`} position={leaf.pos} rotation={leaf.rot}>
            {/* Delicate Stem */}
            <mesh position={[0, -0.04, 0]}>
              <cylinderGeometry args={[0.004, 0.006, 0.09, 6]} />
              <meshStandardMaterial color="#7da35d" roughness={0.5} />
            </mesh>
            {/* Leaf Blade */}
            <mesh scale={[1, 0.18, 1.7]} castShadow>
              <sphereGeometry args={[0.048, 10, 8]} />
              <meshStandardMaterial color={leaf.color} roughness={0.42} side={THREE.DoubleSide} />
            </mesh>
          </group>
        ))}

        {petals.map((petal, i) => (
          <mesh
            key={`petal-${i}`}
            position={petal.pos}
            rotation={petal.rot}
            scale={[1.1, 0.15, 1.65]}
            castShadow
          >
            <sphereGeometry args={[0.045, 10, 8]} />
            <meshPhysicalMaterial
              color={petal.color}
              roughness={0.35}
              clearcoat={0.25}
              side={THREE.DoubleSide}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

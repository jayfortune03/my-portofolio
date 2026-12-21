"use client";

import { Html, Line, RoundedBox } from "@react-three/drei";
import { Canvas, useFrame } from "@react-three/fiber";
import type { MotionValue } from "framer-motion";
import { Component, type ReactNode, useMemo, useRef } from "react";
import { CatmullRomCurve3, type Group, MathUtils, Vector3 } from "three";
import { journeyStops } from "@/app/data/portfolio";

type Palette = {
  route: string;
  stop: string;
  milestone: string;
  fog: string;
  label: string;
};

const darkPalette: Palette = {
  route: "#3c5a4f",
  stop: "#7ef7b9",
  milestone: "#f5b94a",
  fog: "#07100d",
  label: "#edf7f1",
};

const lightPalette: Palette = {
  route: "#9db5aa",
  stop: "#047857",
  milestone: "#c27400",
  fog: "#eef5f1",
  label: "#0c1714",
};

const stopPoints = journeyStops.map(
  (_, index) => new Vector3(index * 2.7, Math.sin(index * 0.95) * 0.7, index % 2 === 0 ? 0 : -1.3),
);
const curve = new CatmullRomCurve3(stopPoints, false, "catmullrom", 0.35);
const routePoints = curve.getPoints(220);

function CameraRig({ progress }: { progress: MotionValue<number> }) {
  const t = useRef(progress.get());
  const look = useMemo(() => new Vector3(), []);
  const position = useMemo(() => new Vector3(), []);

  useFrame((state, delta) => {
    t.current = MathUtils.damp(t.current, progress.get(), 4.5, delta);
    curve.getPoint(t.current, position);
    curve.getPoint(Math.min(t.current + 0.03, 1), look);
    state.camera.position.set(position.x - 1.2, position.y + 2.4, position.z + 6.8);
    state.camera.lookAt(look.x, look.y, look.z);
  });

  return null;
}

function Parcel({
  index,
  activeIndex,
  palette,
}: {
  index: number;
  activeIndex: number;
  palette: Palette;
}) {
  const group = useRef<Group>(null);
  const stop = journeyStops[index];
  const isMilestone = stop.kind === "milestone";
  const isActive = index === activeIndex;
  const color = isMilestone ? palette.milestone : palette.stop;

  useFrame((_, delta) => {
    if (!group.current) {
      return;
    }
    const scale = MathUtils.damp(group.current.scale.x, isActive ? 1.3 : 1, 6, delta);
    group.current.scale.setScalar(scale);
    if (isActive) {
      group.current.rotation.y += delta * 0.6;
    }
  });

  return (
    <group position={stopPoints[index]}>
      <group ref={group} rotation={[0.35, 0.6, 0]}>
        <RoundedBox args={isMilestone ? [0.62, 0.62, 0.62] : [0.48, 0.48, 0.48]} radius={0.05} smoothness={3}>
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={isActive ? 0.55 : 0.12}
            roughness={0.45}
            metalness={0.1}
            transparent
            opacity={isActive ? 1 : 0.72}
          />
        </RoundedBox>
      </group>
      <Html position={[0, 0.8, 0]} center distanceFactor={9} zIndexRange={[5, 0]} style={{ pointerEvents: "none" }}>
        <span
          className="flex flex-col items-center whitespace-nowrap font-mono text-[13px] leading-5"
          style={{ color: palette.label, opacity: isActive ? 1 : 0.5 }}
        >
          <span>{stop.year}</span>
          <span className="font-sans text-[12px]">{stop.org}</span>
        </span>
      </Html>
    </group>
  );
}

class SceneBoundary extends Component<{ children: ReactNode }, { failed: boolean }> {
  state = { failed: false };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    return this.state.failed ? null : this.props.children;
  }
}

export default function JourneyScene({
  progress,
  activeIndex,
  running,
  dark,
}: {
  progress: MotionValue<number>;
  activeIndex: number;
  running: boolean;
  dark: boolean;
}) {
  const palette = dark ? darkPalette : lightPalette;

  return (
    <SceneBoundary>
      <Canvas
        aria-hidden="true"
        className="!absolute inset-0"
        camera={{ position: [-1.2, 2.4, 6.8], fov: 42 }}
        dpr={[1, 1.5]}
        frameloop={running ? "always" : "never"}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
      >
        <fog attach="fog" args={[palette.fog, 5, 15]} />
        <ambientLight intensity={dark ? 0.7 : 1.1} />
        <directionalLight position={[4, 6, 5]} intensity={dark ? 1.4 : 1.8} />
        <Line points={routePoints} color={palette.route} lineWidth={2} dashed dashSize={0.22} gapSize={0.16} />
        {journeyStops.map((stop, index) => (
          <Parcel key={stop.id} index={index} activeIndex={activeIndex} palette={palette} />
        ))}
        <CameraRig progress={progress} />
      </Canvas>
    </SceneBoundary>
  );
}

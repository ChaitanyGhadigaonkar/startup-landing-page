"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";

import cn from "@/lib/utils";

interface BeamConfig {
  id: string;
  trackLeft: string;
  duration: number;
  delay: number;
  repeatDelay: number;
  heightClass?: string;
}

interface ExplosionItem {
  id: string;
  x: number;
  y: number;
}

const TRACK_POSITIONS = [
  "10%",
  "20%",
  "30%",
  "40%",
  "50%",
  "60%",
  "70%",
  "80%",
  "90%",
];

const BEAMS: BeamConfig[] = [
  {
    id: "beam-1",
    trackLeft: "20%",
    duration: 9.2,
    delay: 0.6,
    repeatDelay: 4.5,
    heightClass: "h-16",
  },
  {
    id: "beam-2",
    trackLeft: "30%",
    duration: 8.4,
    delay: 3.0,
    repeatDelay: 5.5,
    heightClass: "h-20",
  },
  {
    id: "beam-3",
    trackLeft: "50%",
    duration: 10.5,
    delay: 1.4,
    repeatDelay: 4.0,
    heightClass: "h-24",
  },
  {
    id: "beam-4",
    trackLeft: "60%",
    duration: 8.8,
    delay: 4.8,
    repeatDelay: 5.0,
    heightClass: "h-16",
  },
  {
    id: "beam-5",
    trackLeft: "80%",
    duration: 9.8,
    delay: 2.4,
    repeatDelay: 6.0,
    heightClass: "h-20",
  },
];

// Deterministic organic particle scatter (varied sizes, velocities, and timings)
const PARTICLES = [
  { id: 0, dx: -38, dy: -22, size: 3, duration: 2.5, delay: 0, opacity: 0.9 },
  { id: 1, dx: -26, dy: -42, size: 5, duration: 2.8, delay: 0.05, opacity: 1 },
  {
    id: 2,
    dx: -11,
    dy: -48,
    size: 2,
    duration: 2.3,
    delay: 0.1,
    opacity: 0.8,
  },
  {
    id: 3,
    dx: 9,
    dy: -46,
    size: 4,
    duration: 2.7,
    delay: 0.04,
    opacity: 0.95,
  },
  {
    id: 4,
    dx: 27,
    dy: -36,
    size: 3,
    duration: 2.4,
    delay: 0.08,
    opacity: 0.85,
  },
  {
    id: 5,
    dx: 41,
    dy: -19,
    size: 5,
    duration: 2.9,
    delay: 0.02,
    opacity: 0.9,
  },
  { id: 6, dx: -44, dy: -7, size: 2, duration: 2.2, delay: 0.14, opacity: 0.7 },
  { id: 7, dx: 46, dy: -5, size: 3, duration: 2.6, delay: 0.07, opacity: 0.75 },
  {
    id: 8,
    dx: -30,
    dy: 14,
    size: 4,
    duration: 2.5,
    delay: 0.12,
    opacity: 0.65,
  },
  { id: 9, dx: 32, dy: 11, size: 2, duration: 2.3, delay: 0.09, opacity: 0.7 },
  { id: 10, dx: -17, dy: -25, size: 6, duration: 3.0, delay: 0, opacity: 0.85 },
  {
    id: 11,
    dx: 18,
    dy: -28,
    size: 3,
    duration: 2.5,
    delay: 0.15,
    opacity: 0.9,
  },
  {
    id: 12,
    dx: -5,
    dy: -31,
    size: 4,
    duration: 2.7,
    delay: 0.06,
    opacity: 0.8,
  },
  {
    id: 13,
    dx: 6,
    dy: -18,
    size: 2,
    duration: 2.2,
    delay: 0.18,
    opacity: 0.65,
  },
  {
    id: 14,
    dx: -21,
    dy: -12,
    size: 3,
    duration: 2.4,
    delay: 0.1,
    opacity: 0.75,
  },
  {
    id: 15,
    dx: 23,
    dy: -14,
    size: 5,
    duration: 2.8,
    delay: 0.03,
    opacity: 0.85,
  },
];

interface HeroBeamsProps {
  targetRef?: React.RefObject<HTMLElement | null>;
  className?: string;
}

const HeroBeams = ({ targetRef, className }: HeroBeamsProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();
  const [explosions, setExplosions] = useState<ExplosionItem[]>([]);

  const handleCollide = useCallback((id: string, x: number, y: number) => {
    setExplosions((prev) => [...prev, { id, x, y }]);
    setTimeout(() => {
      setExplosions((prev) => prev.filter((item) => item.id !== id));
    }, 3300);
  }, []);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none",
        className,
      )}
    >
      {/* Part 1: Ambient gradient + diagonal dashed grid lines with radial fade */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 65% 50% at 50% 0%, color-mix(in oklab, var(--accent) 14%, transparent), transparent 75%)",
        }}
      />

      <div
        className="absolute inset-0"
        style={{
          maskImage:
            "radial-gradient(ellipse 85% 75% at 50% 42%, black 30%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 85% 75% at 50% 42%, black 30%, transparent 100%)",
        }}
      >
        <div className="absolute -inset-[45%] -rotate-[28deg]">
          {TRACK_POSITIONS.map((left) => (
            <div
              key={left}
              style={{ left }}
              className="border-foreground/[0.07] dark:border-foreground/[0.08] absolute top-0 bottom-0 w-px border-l border-dashed"
            />
          ))}

          {/* Part 2a: Diagonal falling beams aligned to the dashed tracks */}
          {!shouldReduceMotion &&
            BEAMS.map((beam) => (
              <CollisionBeam
                key={beam.id}
                beam={beam}
                containerRef={containerRef}
                targetRef={targetRef}
                onCollide={handleCollide}
              />
            ))}
        </div>
      </div>

      {/* Part 2b: Collision explosions rendered in unrotated container coordinates */}
      <AnimatePresence>
        {explosions.map((explosion) => (
          <Explosion key={explosion.id} x={explosion.x} y={explosion.y} />
        ))}
      </AnimatePresence>
    </div>
  );
};

interface CollisionBeamProps {
  beam: BeamConfig;
  containerRef: React.RefObject<HTMLDivElement | null>;
  targetRef?: React.RefObject<HTMLElement | null>;
  onCollide: (id: string, x: number, y: number) => void;
}

const CollisionBeam = ({
  beam,
  containerRef,
  targetRef,
  onCollide,
}: CollisionBeamProps) => {
  const beamRef = useRef<HTMLDivElement>(null);
  const [beamKey, setBeamKey] = useState(0);
  const [cycleResetQueued, setCycleResetQueued] = useState(false);

  useEffect(() => {
    let frameId = 0;

    const checkCollision = () => {
      if (beamRef.current && containerRef.current && !cycleResetQueued) {
        const beamRect = beamRef.current.getBoundingClientRect();
        const containerRect = containerRef.current.getBoundingClientRect();
        const targetRect = targetRef?.current?.getBoundingClientRect();

        const targetTop = targetRect ? targetRect.top : containerRect.bottom;
        const withinHorizontalBounds = targetRect
          ? beamRect.right >= targetRect.left &&
            beamRect.right <= targetRect.right
          : true;

        if (
          withinHorizontalBounds &&
          beamRect.bottom >= targetTop &&
          beamRect.top <= targetTop + 24
        ) {
          onCollide(
            `${beam.id}-${beamKey}`,
            beamRect.right - containerRect.left,
            targetTop - containerRect.top,
          );
          setCycleResetQueued(true);
          return;
        }
      }

      frameId = requestAnimationFrame(checkCollision);
    };

    frameId = requestAnimationFrame(checkCollision);
    return () => cancelAnimationFrame(frameId);
  }, [beam.id, beamKey, containerRef, targetRef, cycleResetQueued, onCollide]);

  useEffect(() => {
    if (!cycleResetQueued) return;

    const restartBeamTimer = setTimeout(() => {
      setCycleResetQueued(false);
      setBeamKey((prev) => prev + 1);
    }, 3400);

    return () => clearTimeout(restartBeamTimer);
  }, [cycleResetQueued]);

  return (
    <motion.div
      key={beamKey}
      ref={beamRef}
      style={{ left: beam.trackLeft }}
      initial={{ top: "-12%", opacity: 0 }}
      animate={{ top: "115%", opacity: [0, 1, 1, 0] }}
      transition={{
        duration: beam.duration,
        delay: beam.delay,
        repeat: Infinity,
        repeatDelay: beam.repeatDelay,
        ease: "linear",
        times: [0, 0.08, 0.9, 1],
      }}
      className={cn(
        "via-accent/70 to-accent absolute w-[2px] -translate-x-1/2 rounded-full bg-gradient-to-b from-transparent",
        beam.heightClass ?? "h-16",
      )}
    />
  );
};

interface ExplosionProps {
  x: number;
  y: number;
}

const Explosion = ({ x, y }: ExplosionProps) => {
  return (
    <div
      style={{
        left: `${x}px`,
        top: `${y}px`,
      }}
      className="pointer-events-none absolute z-20 -translate-x-1/2 -translate-y-1/2"
    >
      <motion.div
        initial={{ opacity: 0, scaleX: 0.4 }}
        animate={{ opacity: [0, 1, 0], scaleX: [0.4, 1.25, 1.6] }}
        exit={{ opacity: 0 }}
        transition={{ duration: 2.2, ease: [0.16, 1, 0.3, 1] }}
        className="via-accent absolute -top-px -left-10 h-[2px] w-20 rounded-full bg-gradient-to-r from-transparent to-transparent blur-[1px]"
      />
      {PARTICLES.map((particle) => (
        <motion.span
          key={particle.id}
          style={{
            width: `${particle.size}px`,
            height: `${particle.size}px`,
          }}
          initial={{ x: 0, y: 0, opacity: particle.opacity, scale: 1 }}
          animate={{
            x: particle.dx,
            y: [0, particle.dy, particle.dy + 10],
            opacity: 0,
            scale: 0.15,
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="bg-accent absolute rounded-full"
        />
      ))}
    </div>
  );
};

export default HeroBeams;

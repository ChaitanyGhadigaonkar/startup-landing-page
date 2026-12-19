"use client";

import { useEffect, useRef } from "react";

import createGlobe from "cobe";
import { CheckCircle2, GitBranch, Globe, Sparkles, Zap } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";

import Container from "@/components/ui/container";
import cn from "@/lib/utils";

const EDGE_MARKERS: { location: [number, number]; size: number }[] = [
  { location: [37.7595, -122.4367], size: 0.05 }, // San Francisco
  { location: [40.7128, -74.006], size: 0.06 }, // New York
  { location: [51.5074, -0.1278], size: 0.05 }, // London
  { location: [50.1109, 8.6821], size: 0.04 }, // Frankfurt
  { location: [35.6762, 139.6503], size: 0.06 }, // Tokyo
  { location: [1.3521, 103.8198], size: 0.05 }, // Singapore
  { location: [-33.8688, 151.2093], size: 0.04 }, // Sydney
  { location: [19.076, 72.8777], size: 0.05 }, // Mumbai
];

const EdgeGlobe = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let phi = 0.8;
    let frameId = 0;
    let globe: ReturnType<typeof createGlobe> | null = null;

    try {
      globe = createGlobe(canvas, {
        devicePixelRatio: 2,
        width: 600,
        height: 600,
        phi,
        theta: 0.25,
        dark: 1,
        diffuse: 1.2,
        mapSamples: 16000,
        mapBrightness: 6,
        baseColor: [0.12, 0.14, 0.18],
        markerColor: [0.23, 0.51, 0.96],
        glowColor: [0.15, 0.35, 0.75],
        markers: EDGE_MARKERS,
      });
    } catch {
      return;
    }

    if (!shouldReduceMotion) {
      const animate = () => {
        phi += 0.0035;
        globe?.update({ phi });
        frameId = requestAnimationFrame(animate);
      };
      frameId = requestAnimationFrame(animate);
    }

    return () => {
      if (frameId) cancelAnimationFrame(frameId);
      globe?.destroy();
    };
  }, [shouldReduceMotion]);

  return (
    <div className="relative flex h-56 w-full items-center justify-center overflow-hidden sm:h-72">
      <canvas
        ref={canvasRef}
        aria-label="Global edge network globe"
        className="h-[340px] w-[340px] translate-y-12 scale-90 sm:h-[380px] sm:w-[380px] sm:scale-100"
        style={{ width: 380, height: 380, maxWidth: "none" }}
      />
    </div>
  );
};

const DeployPipelineVisual = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <div className="relative flex min-h-[220px] items-center justify-center overflow-hidden px-4 py-8 sm:min-h-[250px]">
      {/* Subtle connector path behind cards */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 180"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d="M 110 90 H 210 C 225 90 230 90 245 90 H 355 C 370 90 375 90 390 90 H 490"
          className="stroke-border"
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        {!shouldReduceMotion && (
          <motion.path
            d="M 110 90 H 490"
            className="stroke-accent"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="36 220"
            animate={{ strokeDashoffset: [256, 0] }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        )}
      </svg>

      <div className="relative z-10 grid w-full grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
        <div className="border-border bg-background flex min-h-[112px] flex-col justify-center rounded-2xl border p-3.5 shadow-sm">
          <pre className="text-foreground/85 overflow-x-auto font-mono text-[11px] leading-relaxed">
            <code>{`git add .\ngit commit -m "update"\ngit push`}</code>
          </pre>
        </div>

        <div className="border-border bg-background flex min-h-[112px] items-center justify-center rounded-2xl border p-4 shadow-sm">
          <div className="rounded-xl bg-white p-2">
            <Image
              src="/assets/icons/github.svg"
              alt="GitHub"
              width={40}
              height={40}
              className="h-10 w-10"
            />
          </div>
        </div>

        <div className="border-border bg-background flex min-h-[112px] flex-col items-center justify-center gap-1.5 rounded-2xl border p-4 shadow-sm">
          <div className="rounded-xl bg-white px-2.5 py-1.5">
            <Image
              src="/assets/icons/aws.svg"
              alt="AWS"
              width={48}
              height={28}
              className="h-7 w-auto"
            />
          </div>
          <span className="text-muted-foreground text-xs">
            Your site is live ✨
          </span>
        </div>
      </div>
    </div>
  );
};

const WorkflowVisual = () => {
  const steps = [
    {
      label: "Git Push",
      meta: "main · #8f2a1c",
      time: "2s",
      icon: GitBranch,
      done: true,
    },
    {
      label: "Zero-Config Build",
      meta: "Next.js 16 · Turbopack",
      time: "14s",
      icon: Zap,
      done: true,
    },
    {
      label: "Edge Rollout",
      meta: "32 global regions",
      time: "4s",
      icon: Globe,
      done: false,
    },
  ];

  return (
    <div className="px-6 pt-2 sm:px-7">
      <div className="border-border bg-background overflow-hidden rounded-t-2xl border border-b-0 p-4 sm:p-5">
        <div className="border-border/70 flex items-center justify-between border-b pb-3">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-foreground text-xs font-medium">
              Production Pipeline
            </span>
          </div>
          <span className="border-border bg-muted text-muted-foreground rounded-full border px-2.5 py-0.5 font-mono text-[11px]">
            novadeploy.app
          </span>
        </div>

        <div className="mt-3.5 space-y-2.5">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.label}
                className="border-border/70 bg-muted/40 flex items-center justify-between rounded-xl border px-3 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <div className="border-border bg-background text-foreground flex h-7 w-7 items-center justify-center rounded-lg border">
                    <Icon className="h-3.5 w-3.5" />
                  </div>
                  <div>
                    <p className="text-foreground text-xs font-medium">
                      {step.label}
                    </p>
                    <p className="text-muted-foreground text-[11px]">
                      {step.meta}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1.5">
                  <span className="text-muted-foreground font-mono text-[11px]">
                    {step.time}
                  </span>
                  <CheckCircle2
                    className={cn(
                      "h-3.5 w-3.5",
                      step.done
                        ? "text-emerald-500"
                        : "text-accent dark:text-blue-400",
                    )}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const CopyGeneratorVisual = () => {
  const suggestions = [
    {
      title: "Deploy your websites in seconds, not hours.",
      tag: "Selected",
      active: true,
    },
    {
      title: "Ship globally with zero infrastructure overhead.",
      tag: "Variant B",
      active: false,
    },
    {
      title: "Instant previews and rollbacks on every git push.",
      tag: "Variant C",
      active: false,
    },
  ];

  return (
    <div className="px-6 pt-2 sm:px-7">
      <div className="border-border bg-background overflow-hidden rounded-t-2xl border border-b-0">
        {/* macOS window titlebar with tabs */}
        <div className="border-border/70 bg-muted/50 flex items-end justify-between gap-3 border-b px-4 pt-2.5">
          <div className="flex items-center gap-3 pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            </div>
          </div>

          <div className="flex min-w-0 flex-1 items-end gap-1">
            <div className="border-border/70 bg-background text-foreground -mb-px inline-flex items-center gap-1.5 rounded-t-lg border border-b-0 px-3 py-1.5 text-[11px] font-medium">
              <Sparkles className="text-accent h-3 w-3 shrink-0 dark:text-blue-400" />
              <span className="truncate">Copy Assistant</span>
            </div>
            <div className="text-muted-foreground hidden items-center rounded-t-lg px-3 py-1.5 text-[11px] sm:inline-flex">
              <span className="truncate">SEO Meta</span>
            </div>
          </div>

          <span className="text-muted-foreground hidden pb-2 font-mono text-[10px] sm:inline">
            novadeploy.app/ai
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <div className="border-border bg-muted/50 flex items-center justify-between gap-2.5 rounded-xl border px-3 py-2">
            <span className="text-muted-foreground text-xs leading-snug sm:truncate">
              Write a crisp hero headline for edge deployments...
            </span>
            <span className="bg-accent text-accent-foreground shrink-0 rounded-lg px-2.5 py-1 text-[11px] font-medium">
              Generate
            </span>
          </div>

          <div className="mt-3 space-y-2">
            {suggestions.map((item) => (
              <div
                key={item.title}
                className={cn(
                  "flex items-start justify-between gap-2.5 rounded-xl border px-3 py-2.5 sm:items-center sm:gap-3",
                  item.active
                    ? "border-accent/40 bg-accent/5"
                    : "border-border/70 bg-muted/30",
                )}
              >
                <p className="text-foreground text-xs leading-snug font-medium sm:truncate">
                  {item.title}
                </p>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-2 py-0.5 text-[10px] font-medium",
                    item.active
                      ? "bg-accent/15 text-accent dark:bg-blue-500/20 dark:text-blue-300"
                      : "bg-muted text-muted-foreground",
                  )}
                >
                  {item.tag}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

const BentoCard = ({ children, className, delay = 0 }: BentoCardProps) => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.45,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.21, 0.47, 0.32, 0.98],
      }}
      className={cn(
        "border-border bg-card flex flex-col justify-between overflow-hidden rounded-3xl border shadow-sm shadow-black/5 dark:shadow-black/15",
        className,
      )}
    >
      {children}
    </motion.div>
  );
};

const FeaturesSection = () => {
  return (
    <section id="features" className="scroll-mt-24 py-20 sm:py-28 lg:py-32">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-display-section text-foreground">
            Deployments made easy
          </h2>
          <p className="text-body-lead text-muted-foreground mx-auto mt-3 max-w-md">
            Deploy with ease, leave complexities to us.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:gap-6 md:grid-cols-2 lg:grid-cols-12">
          {/* Card 1: One click deploy */}
          <BentoCard className="md:col-span-2 lg:col-span-7" delay={0}>
            <DeployPipelineVisual />
            <div className="p-6 pt-2 sm:p-7 sm:pt-2">
              <h3 className="text-display-card text-foreground">
                One click deploy
              </h3>
              <p className="text-muted-foreground mt-1.5 max-w-md text-sm leading-relaxed">
                Deploy your app in seconds, with our one click deploy feature.
              </p>
            </div>
          </BentoCard>

          {/* Card 2: Intuitive workflow */}
          <BentoCard className="md:col-span-1 lg:col-span-5" delay={0.08}>
            <div className="p-6 pb-4 sm:p-7 sm:pb-4">
              <h3 className="text-display-card text-foreground">
                Intuitive workflow
              </h3>
              <p className="text-muted-foreground mt-1.5 max-w-sm text-sm leading-relaxed">
                With our intuitive workflow, you can easily manage your app
                without complex steps.
              </p>
            </div>
            <WorkflowVisual />
          </BentoCard>

          {/* Card 3: Hosting over the edge */}
          <BentoCard className="md:col-span-1 lg:col-span-5" delay={0.12}>
            <div className="p-6 pb-0 sm:p-7 sm:pb-0">
              <h3 className="text-display-card text-foreground">
                Hosting over the edge
              </h3>
              <p className="text-muted-foreground mt-1.5 max-w-sm text-sm leading-relaxed">
                With our edge network, we host your website by going into each
                city by ourselves.
              </p>
            </div>
            <EdgeGlobe />
          </BentoCard>

          {/* Card 4: Running out of copy */}
          <BentoCard className="md:col-span-2 lg:col-span-7" delay={0.16}>
            <div className="p-6 pb-4 sm:p-7 sm:pb-4">
              <h3 className="text-display-card text-foreground">
                Running out of copy
              </h3>
              <p className="text-muted-foreground mt-1.5 max-w-md text-sm leading-relaxed">
                You are running out of copy for your website, we can generate
                copy for you.
              </p>
            </div>
            <CopyGeneratorVisual />
          </BentoCard>
        </div>
      </Container>
    </section>
  );
};

export default FeaturesSection;

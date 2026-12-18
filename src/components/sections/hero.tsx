"use client";

import { useRef } from "react";

import { ArrowRight, Terminal } from "lucide-react";
import { type Variants, motion, useReducedMotion } from "motion/react";
import Image from "next/image";

import HeroBeams from "@/components/effects/hero-beams";
import Button from "@/components/ui/button";
import Container from "@/components/ui/container";

const avatars = [
  { src: "/assets/avatars/avatar-1.jpg", alt: "Team member 1" },
  { src: "/assets/avatars/avatar-2.jpg", alt: "Team member 2" },
  { src: "/assets/avatars/avatar-3.jpg", alt: "Team member 3" },
  { src: "/assets/avatars/avatar-4.jpg", alt: "Team member 4" },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const HeroSection = () => {
  const shouldReduceMotion = useReducedMotion();
  const dashboardRef = useRef<HTMLDivElement>(null);

  const itemVariants: Variants = {
    hidden: {
      opacity: 0,
      y: shouldReduceMotion ? 0 : 16,
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.45,
        ease: [0.21, 0.47, 0.32, 0.98],
      },
    },
  };

  return (
    <section className="relative overflow-hidden pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28">
      <HeroBeams targetRef={dashboardRef} />
      <Container className="relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="mx-auto flex max-w-3xl flex-col items-center text-center"
        >
          <motion.h1
            variants={itemVariants}
            className="text-display-hero text-foreground"
          >
            Deploy your websites in seconds, not hours.
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-body-lead text-foreground/80 mt-4 max-w-xl sm:mt-6 sm:max-w-2xl"
          >
            Push your code and let NovaDeploy handle zero-config builds, global
            edge routing, and instant rollbacks—so your team ships faster with
            zero infrastructure overhead.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="mt-7 flex flex-row flex-wrap items-center justify-center gap-2.5 sm:mt-9 sm:gap-4"
          >
            <Button
              variant="accent"
              size="lg"
              className="h-9 px-3.5 text-xs sm:h-11 sm:px-6 sm:text-sm"
            >
              <span>Start Deploying</span>
              <ArrowRight className="size-3.5 sm:size-4" />
            </Button>
            <Button
              variant="secondary"
              size="lg"
              className="h-9 px-3.5 text-xs sm:h-11 sm:px-6 sm:text-sm"
            >
              <Terminal className="size-3.5 sm:size-4" />
              <span>View Docs</span>
            </Button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="mt-8 flex flex-col items-center gap-2.5 sm:mt-10 sm:flex-row sm:gap-3"
          >
            <div className="flex -space-x-2.5">
              {avatars.map((avatar) => (
                <Image
                  key={avatar.src}
                  src={avatar.src}
                  alt={avatar.alt}
                  width={32}
                  height={32}
                  className="border-background size-8 rounded-full border-2 object-cover"
                />
              ))}
            </div>
            <p className="text-muted-foreground text-sm">
              Trusted by{" "}
              <span className="text-foreground font-medium">10,000+</span>{" "}
              engineering teams worldwide
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          ref={dashboardRef}
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.55,
            delay: shouldReduceMotion ? 0 : 0.32,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          className="border-border bg-muted dark:bg-muted/60 relative mx-auto mt-16 max-w-5xl rounded-[20px] border p-1.5 shadow-sm shadow-black/5 sm:mt-20 sm:rounded-[24px] sm:p-4 dark:shadow-black/15"
        >
          <div className="border-border bg-background overflow-hidden rounded-[16px] border">
            <Image
              src="/assets/hero-dashboard.png"
              alt="NovaDeploy production dashboard preview"
              width={1408}
              height={768}
              priority
              sizes="(max-width: 1024px) 100vw, 1024px"
              className="h-auto w-full object-cover"
            />
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default HeroSection;

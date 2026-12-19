"use client";

import { ArrowRight, Star } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import Image from "next/image";

import Button from "@/components/ui/button";
import Container from "@/components/ui/container";

const DEVELOPER_AVATARS = [
  { src: "/assets/avatars/avatar-1.jpg", alt: "Developer portrait 1" },
  { src: "/assets/avatars/avatar-2.jpg", alt: "Developer portrait 2" },
  { src: "/assets/avatars/avatar-3.jpg", alt: "Developer portrait 3" },
  { src: "/assets/avatars/avatar-4.jpg", alt: "Developer portrait 4" },
  { src: "/assets/avatars/avatar-5.jpg", alt: "Developer portrait 5" },
  { src: "/assets/avatars/avatar-6.jpg", alt: "Developer portrait 6" },
];

const CtaSection = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="contact" className="scroll-mt-24 py-20 sm:py-28 lg:py-32">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            duration: shouldReduceMotion ? 0 : 0.45,
            ease: [0.21, 0.47, 0.32, 0.98],
          }}
          className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-center lg:gap-12"
        >
          <div className="max-w-lg">
            <h2 className="text-display-section text-foreground">
              Host your websites with zero friction today.
            </h2>
            <p className="text-body-lead text-muted-foreground mt-4 max-w-md">
              Experience lightning-fast hosting with unparalleled reliability.
              Our edge infrastructure keeps your site online 24/7 with 99.9%
              uptime guaranteed.
            </p>

            <div className="mt-7 flex flex-col gap-3">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center -space-x-2.5">
                  {DEVELOPER_AVATARS.map((avatar, index) => (
                    <motion.div
                      key={avatar.src}
                      whileHover={
                        shouldReduceMotion
                          ? undefined
                          : { y: -3, scale: 1.08, zIndex: 20 }
                      }
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 24,
                      }}
                      className="border-background bg-muted relative size-11 overflow-hidden rounded-2xl border-2 shadow-sm shadow-black/10 sm:size-12 dark:shadow-black/30"
                      style={{ zIndex: index + 1 }}
                    >
                      <Image
                        src={avatar.src}
                        alt={avatar.alt}
                        width={48}
                        height={48}
                        className="h-full w-full object-cover"
                      />
                    </motion.div>
                  ))}
                </div>

                <div
                  className="flex items-center gap-1"
                  aria-label="Rated 5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      aria-hidden="true"
                      className="size-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
              </div>

              <p className="text-muted-foreground text-sm">
                Trusted by 27,000+ developers
              </p>
            </div>
          </div>

          <div className="shrink-0">
            <Button
              variant="accent"
              size="lg"
              className="group hover:opacity-95"
            >
              <span>Book a call</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
              />
            </Button>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default CtaSection;

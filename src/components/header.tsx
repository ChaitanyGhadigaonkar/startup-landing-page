"use client";

import { useState } from "react";

import { Menu, X } from "lucide-react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import Image from "next/image";
import Link from "next/link";

import Button from "@/components/ui/button";
import cn from "@/lib/utils";

import ThemeToggle from "./theme-toggle";

const navItems = ["Features", "Pricing", "Contact"];

const Header = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  return (
    <header className="fixed top-0 right-0 left-0 z-50 px-4">
      <motion.div
        initial={false}
        animate={
          scrolled
            ? {
                maxWidth: "52rem",
                y: 4,
              }
            : {
                maxWidth: "64rem",
                y: 0,
              }
        }
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : {
                duration: 0.3,
                ease: [0.22, 1, 0.36, 1],
              }
        }
        className={cn(
          "mx-auto mt-4 flex w-full max-w-5xl items-center justify-between rounded-2xl border px-4 py-2 transition-[background-color,border-color,box-shadow] duration-300 sm:px-5",
          "backdrop-blur-xl backdrop-saturate-150",
          scrolled
            ? "border-border/80 bg-background/85 shadow-sm shadow-black/5 dark:shadow-black/15"
            : "border-border/50 bg-background/60 shadow-none",
        )}
      >
        <Link href="/" className="flex items-center gap-2">
          <Image
            src={"/assets/logos/startup-mark.svg"}
            alt="StartUp"
            width={29}
            height={24}
            className="h-6 w-auto"
          />
          <span className="text-sm font-semibold tracking-[-0.015em]">
            StartUp
          </span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          onMouseLeave={() => setActiveIndex(null)}
        >
          {navItems.map((item, index) => (
            <Link
              href={`#${item.toLowerCase()}`}
              key={item}
              className={cn(
                "relative rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150 focus-visible:outline-none",
                activeIndex === index
                  ? "text-foreground"
                  : "text-foreground/75 hover:text-foreground",
              )}
              onMouseEnter={() => setActiveIndex(index)}
              onFocus={() => setActiveIndex(index)}
            >
              <span className="relative z-10">{item}</span>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    layoutId="hovered-backdrop"
                    className="bg-foreground/6 dark:bg-foreground/10 absolute inset-0 rounded-full"
                    transition={{
                      duration: 0.25,
                      ease: "easeInOut",
                    }}
                  />
                )}
              </AnimatePresence>
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <Button variant="accent" size="sm" className="hidden md:inline-flex">
            Get Started
          </Button>
          <button
            type="button"
            aria-label={
              mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="border-border bg-muted text-foreground hover:bg-muted/80 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border transition-colors md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </motion.div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-menu"
            initial={
              shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: -8 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: "easeOut" }}
            className={cn(
              "mx-auto mt-2 w-full max-w-5xl rounded-2xl border p-4 md:hidden",
              "border-border/80 bg-background/95 shadow-sm shadow-black/5 backdrop-blur-xl backdrop-saturate-150 dark:shadow-black/15",
            )}
          >
            <nav className="flex flex-col gap-1">
              {navItems.map((item) => (
                <Link
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-foreground/80 hover:bg-foreground/6 hover:text-foreground rounded-xl px-3 py-2.5 text-sm font-medium transition-colors"
                >
                  {item}
                </Link>
              ))}
            </nav>
            <div className="border-border/60 mt-3 border-t pt-3">
              <Button
                variant="accent"
                size="md"
                className="w-full"
                onClick={() => setMobileMenuOpen(false)}
              >
                Get Started
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;

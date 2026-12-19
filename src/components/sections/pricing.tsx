"use client";

import { useState } from "react";

import { Check } from "lucide-react";
import { motion, useReducedMotion } from "motion/react";

import Button from "@/components/ui/button";
import Container from "@/components/ui/container";
import cn from "@/lib/utils";

type BillingCycle = "monthly" | "annual";

interface PricingTier {
  name: string;
  description: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  cta: string;
  highlighted?: boolean;
  badge?: string;
  features: string[];
}

const PRICING_TIERS: PricingTier[] = [
  {
    name: "Hobby",
    description: "Everything you need to ship side projects and prototypes.",
    monthlyPrice: 0,
    annualPrice: 0,
    cta: "Start for Free",
    features: [
      "100 GB global edge bandwidth",
      "3 concurrent builds",
      "Automatic HTTPS & custom domains",
      "Git push to deploy",
      "Community support",
    ],
  },
  {
    name: "Pro",
    description: "For growing engineering teams shipping production apps.",
    monthlyPrice: 20,
    annualPrice: 16,
    cta: "Start Pro Trial",
    highlighted: true,
    badge: "Most Popular",
    features: [
      "1 TB global edge bandwidth",
      "Unlimited concurrent builds",
      "Instant rollbacks & preview URLs",
      "AI Copy Assistant & SEO meta",
      "Up to 5 team seats included",
      "Email & priority chat support",
    ],
  },
  {
    name: "Enterprise",
    description: "Dedicated infrastructure, compliance, and custom SLAs.",
    monthlyPrice: null,
    annualPrice: null,
    cta: "Contact Sales",
    features: [
      "Dedicated edge clusters",
      "99.99% uptime SLA guarantee",
      "SAML SSO & granular RBAC",
      "Audit logs & SOC 2 reports",
      "24/7 dedicated engineering support",
    ],
  },
];

const PricingSection = () => {
  const [billing, setBilling] = useState<BillingCycle>("monthly");
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="pricing" className="scroll-mt-24 py-20 sm:py-28 lg:py-32">
      <Container>
        <div className="mx-auto max-w-xl text-center">
          <h2 className="text-display-section text-foreground">
            Simple, predictable pricing
          </h2>
          <p className="text-body-lead text-muted-foreground mx-auto mt-3 max-w-md">
            Start free, scale seamlessly as your deployments grow.
          </p>

          <div
            role="group"
            aria-label="Billing frequency"
            className="border-border bg-muted/60 mt-8 inline-flex items-center rounded-full border p-1"
          >
            {(["monthly", "annual"] as const).map((cycle) => {
              const isActive = billing === cycle;
              return (
                <button
                  key={cycle}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => setBilling(cycle)}
                  className={cn(
                    "relative cursor-pointer rounded-full px-4 py-1.5 text-sm font-medium transition-colors duration-150",
                    isActive
                      ? "text-foreground"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="billing-pill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: "spring", stiffness: 420, damping: 32 }
                      }
                      className="bg-background border-border/80 absolute inset-0 rounded-full border shadow-xs"
                    />
                  )}
                  <span className="relative z-10 inline-flex items-center gap-1.5">
                    <span>{cycle === "monthly" ? "Monthly" : "Annual"}</span>
                    {cycle === "annual" && (
                      <span className="bg-accent/15 text-accent rounded-full px-2 py-0.5 text-[11px] font-semibold dark:bg-blue-500/20 dark:text-blue-300">
                        Save 20%
                      </span>
                    )}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:mt-16 sm:gap-6 md:grid-cols-2 lg:grid-cols-3 lg:items-stretch">
          {PRICING_TIERS.map((tier, index) => {
            const price =
              billing === "monthly" ? tier.monthlyPrice : tier.annualPrice;
            const isThirdTier = index === 2;

            return (
              <motion.div
                key={tier.name}
                initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: shouldReduceMotion ? 0 : 0.45,
                  delay: shouldReduceMotion ? 0 : index * 0.08,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                className={cn(
                  "bg-card relative flex flex-col justify-between rounded-3xl border p-6 shadow-sm shadow-black/5 sm:p-8 dark:shadow-black/15",
                  isThirdTier && "md:col-span-2 lg:col-span-1",
                  tier.highlighted
                    ? "border-accent/60 ring-accent/20 ring-1"
                    : "border-border",
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-display-card text-foreground">
                      {tier.name}
                    </h3>
                    {tier.badge && (
                      <span className="bg-accent text-accent-foreground rounded-full px-2.5 py-0.5 text-xs font-medium">
                        {tier.badge}
                      </span>
                    )}
                  </div>

                  <p className="text-muted-foreground mt-1.5 text-sm leading-relaxed">
                    {tier.description}
                  </p>

                  <div className="mt-6 flex items-baseline gap-1.5">
                    {price !== null ? (
                      <>
                        <span className="text-foreground text-4xl font-semibold tracking-tight tabular-nums">
                          ${price}
                        </span>
                        <span className="text-muted-foreground text-sm">
                          / month
                        </span>
                      </>
                    ) : (
                      <span className="text-foreground text-4xl font-semibold tracking-tight">
                        Custom
                      </span>
                    )}
                  </div>

                  <p className="text-muted-foreground mt-1 min-h-4 text-xs">
                    {price !== null && price > 0 && billing === "annual"
                      ? `Billed annually ($${price * 12}/yr)`
                      : price === 0
                        ? "Free forever, no credit card required"
                        : price !== null
                          ? "Billed monthly, cancel anytime"
                          : "Tailored volume & security terms"}
                  </p>

                  <ul
                    className={cn(
                      "border-border/70 mt-6 space-y-3 border-t pt-6",
                      isThirdTier &&
                        "md:grid md:grid-cols-2 md:space-y-0 md:gap-x-6 md:gap-y-3 lg:block lg:space-y-3",
                    )}
                  >
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="text-foreground/90 flex items-start gap-2.5 text-sm"
                      >
                        <Check className="text-accent mt-0.5 size-4 shrink-0 dark:text-blue-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <Button
                  variant={tier.highlighted ? "accent" : "secondary"}
                  size="lg"
                  className="mt-8 w-full"
                >
                  {tier.cta}
                </Button>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default PricingSection;

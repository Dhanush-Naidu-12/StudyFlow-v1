"use client";

import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { FREE_PLAN_ITEMS, PLUS_PLAN_ITEMS } from "./data";
import { StudyFlowWordmark } from "./studyflow-logo";

interface PricingSectionProps {
  onOpenAccess: (mode: "login" | "signup", contextLabel?: string) => void;
}

/**
 * Side-by-side Free (crisp white) and Plus (solid black with silver SVG logo)
 * pricing cards matching the uploaded reference image.
 */
export function PricingSection({ onOpenAccess }: PricingSectionProps) {
  return (
    <section
      id="pricing"
      aria-label="StudyFlow pricing"
      className="relative scroll-mt-16 bg-[#fdfbf8] px-4 pt-20 pb-20 sm:px-6 sm:pt-28 sm:pb-24"
    >
      {/* Subtle top blend out of the pale sky band */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20 bg-gradient-to-b from-[#edf6fc] to-transparent"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[960px]">
        <div className="mb-12 text-center sm:mb-14">
          <h2 className="font-serif text-[clamp(2.4rem,4.8vw,3.6rem)] leading-[1.08] font-normal tracking-[-0.03em] text-[#0b0f14]">
            Your pace, your plan
          </h2>
          <p className="mx-auto mt-3 max-w-md text-[15.5px] leading-relaxed text-[#4f5963]">
            Use it now and then, or integrate it into your daily flow.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Free white card */}
          <Card className="flex flex-col justify-between gap-0 rounded-[28px] border border-[#ebe8e3] bg-white p-8 text-[#0b0f14] shadow-[0_20px_48px_rgba(15,23,42,0.06)] ring-0 sm:p-10">
            <div>
              <h3 className="font-serif text-[36px] leading-none font-normal tracking-[-0.025em] text-[#0b0f14]">
                Free
              </h3>
              <p className="mt-4 font-serif text-[21px] leading-[1.35] font-normal text-[#1e242b]">
                Full access, great if you use it occasionally each week.
              </p>

              <ul className="mt-7 space-y-2.5 text-[13.5px] text-[#4c5761]">
                {FREE_PLAN_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#0b0f14]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <div className="flex items-baseline gap-1.5">
                <span className="font-serif text-[46px] leading-none font-normal tracking-[-0.03em] text-[#0b0f14] tabular-nums">
                  ₹0
                </span>
                <span className="font-serif text-[19px] text-[#7a828a]">
                  /month
                </span>
              </div>

              <Button
                type="button"
                onClick={() => onOpenAccess("signup", "Free plan")}
                className="mt-6 h-12 rounded-full bg-[#060606] px-8 text-[14px] font-semibold text-white hover:bg-[#1e2024]"
              >
                Get Started
              </Button>
            </div>
          </Card>

          {/* Plus black card */}
          <Card className="flex flex-col justify-between gap-0 rounded-[28px] border border-[#19191b] bg-[#040404] p-8 text-white shadow-[0_24px_56px_rgba(4,4,6,0.24)] ring-0 sm:p-10">
            <div>
              <div className="flex items-center gap-3">
                <StudyFlowWordmark tone="light" height={24} />
                <Badge className="rounded-full bg-white px-3 py-1 text-[11px] font-bold tracking-[0.06em] text-[#040404] uppercase hover:bg-white">
                  PLUS
                </Badge>
              </div>
              <p className="mt-4 font-serif text-[21px] leading-[1.35] font-normal text-white/95">
                Designed to effortlessly fit into your everyday flow.
              </p>

              <ul className="mt-7 space-y-2.5 text-[13.5px] text-white/75">
                {PLUS_PLAN_ITEMS.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <Check className="mt-0.5 size-4 shrink-0 text-[#97e0a8]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-10">
              <p className="text-[15px] font-medium text-white/55 line-through tabular-nums">
                ₹658.3
              </p>
              <div className="mt-1 flex items-baseline gap-1.5">
                <span className="font-serif text-[46px] leading-none font-normal tracking-[-0.03em] text-white tabular-nums">
                  ₹493.8
                </span>
                <span className="font-serif text-[19px] text-white/60">
                  /month
                </span>
              </div>
              <p className="mt-1.5 text-[12px] text-[#97e0a8]">
                Includes up to 25% Momentum streak discount
              </p>

              <Button
                type="button"
                onClick={() => onOpenAccess("signup", "Plus plan")}
                className="mt-5 h-12 rounded-full bg-white px-8 text-[14px] font-semibold text-[#040404] hover:bg-white/90"
              >
                Upgrade to Plus
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}

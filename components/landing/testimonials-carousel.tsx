"use client";

import * as React from "react";
import { Pause } from "lucide-react";
import { cn } from "cn";
import { Card, CardContent } from "@/components/ui/card";
import { TESTIMONIALS } from "./data";

/**
 * Seamless infinite-loop horizontal carousel of student reviews that pauses
 * immediately when hovered or focused by keyboard.
 */
export function TestimonialsCarousel() {
  const [paused, setPaused] = React.useState(false);

  return (
    <section
      id="reviews"
      aria-label="What students say about StudyFlow"
      className="relative w-full scroll-mt-24 pt-6 pb-20 sm:pt-10 sm:pb-28"
    >
      <div className="mx-auto mb-10 max-w-xl px-6 text-center">
        <h2 className="font-serif text-[clamp(2rem,3.6vw,2.9rem)] leading-[1.14] font-normal tracking-[-0.025em] text-[#0b0f14]">
          Loved by calm, focused learners
        </h2>
        <p className="mt-2.5 text-[15px] leading-relaxed text-[#354c60]">
          Students upload once and let StudyFlow keep their schedule, focus, and
          interviews on track.
        </p>
      </div>

      {/* Infinite marquee viewport — pauses immediately on hover or focus */}
      <div
        className="carousel-marquee-viewport relative w-full overflow-hidden py-3"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div className="carousel-marquee-track flex w-max gap-5 pr-5">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1}
              className="flex shrink-0 gap-5"
            >
              {TESTIMONIALS.map((item) => (
                <Card
                  key={`${loopIndex}-${item.id}`}
                  tabIndex={loopIndex === 0 ? 0 : -1}
                  className="w-[310px] shrink-0 justify-between gap-0 rounded-[26px] border border-white/85 bg-white/95 p-6 text-[#0b0f14] shadow-[0_18px_40px_rgba(32,92,136,0.1)] ring-0 backdrop-blur-sm transition-transform duration-200 hover:-translate-y-1 sm:w-[350px]"
                >
                  <CardContent className="p-0">
                    <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#eef5fb] px-3 py-1 text-[11.5px] font-semibold text-[#23435e]">
                      <span
                        className={cn("size-2 rounded-full", item.dotColor)}
                        aria-hidden="true"
                      />
                      {item.module}
                    </div>
                    <p className="font-serif text-[18px] leading-[1.45] font-normal text-[#101822]">
                      “{item.quote}”
                    </p>
                  </CardContent>

                  <div className="mt-6 border-t border-[#edf1f5] pt-4">
                    <p className="text-[13.5px] font-semibold text-[#0b0f14]">
                      {item.author}
                    </p>
                    <p className="text-[12px] text-[#5e7182]">{item.role}</p>
                  </div>
                </Card>
              ))}
            </div>
          ))}
        </div>
      </div>

      
    </section>
  );
}

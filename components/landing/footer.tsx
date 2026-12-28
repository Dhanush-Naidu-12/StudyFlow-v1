"use client";

import { ArrowRight, Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FOOTER_COLUMNS } from "./data";
import { StudyFlowWordmark } from "./studyflow-logo";

interface FooterProps {
  onOpenAccess: (mode: "login" | "signup", contextLabel?: string) => void;
}

/**
 * Sage-green painterly CTA banner paired with the full-width dark rounded-top
 * multi-column footer from the uploaded reference screenshot.
 */
export function Footer({ onOpenAccess }: FooterProps) {
  return (
    <div className="bg-[#fdfbf8]">
      {/* Green textured CTA banner */}
      <div className="mx-auto max-w-[1160px] px-4 pb-12 sm:px-6 sm:pb-16">
        <div className="green-cta-banner relative overflow-hidden rounded-[28px] px-7 py-10 shadow-[0_20px_50px_rgba(32,110,56,0.16)] sm:px-12 sm:py-12">
          {/* Painterly soft wave brush strokes */}
          <svg
            viewBox="0 0 1200 260"
            fill="none"
            preserveAspectRatio="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full opacity-45"
          >
            <path
              d="M-40 180C180 40 380 250 610 120C820 0 1010 180 1260 60"
              stroke="#c9f3d2"
              strokeWidth="44"
              strokeLinecap="round"
            />
            <path
              d="M-20 40C240 200 460 -10 740 140C960 250 1120 120 1240 190"
              stroke="#b7efc3"
              strokeWidth="30"
              strokeLinecap="round"
            />
            <path
              d="M120 260C360 120 620 280 900 110C1060 10 1140 80 1250 20"
              stroke="#d5f7dc"
              strokeWidth="18"
              strokeLinecap="round"
            />
          </svg>

          <div className="relative z-10 flex flex-col justify-between gap-7 md:flex-row md:items-center">
            <div>
              <h2 className="font-serif text-[clamp(2.3rem,4.4vw,3.5rem)] leading-[1.06] font-normal italic tracking-[-0.025em] text-[#09120b]">
                Let’s get started
              </h2>
              <p className="mt-2.5 font-serif text-[clamp(1.2rem,2.1vw,1.65rem)] leading-snug text-[#112416]">
                Start for free. No credit card required.
              </p>
              <p className="mt-1.5 text-[13.5px] font-medium text-[#1b3c23]/80">
                No prompts needed — just upload your syllabus & resume.
              </p>
            </div>

            <div className="flex flex-col items-stretch gap-3 sm:items-end">
              <Button
                type="button"
                onClick={() => onOpenAccess("signup", "Syllabus upload")}
                className="h-11 rounded-full bg-white/95 px-6 text-[13.5px] font-semibold text-[#0b0f14] shadow-[0_8px_20px_rgba(12,56,24,0.12)] hover:bg-white"
              >
                <Upload className="size-4" />
                Upload Syllabus & Resume
              </Button>
              <Button
                type="button"
                onClick={() => onOpenAccess("signup")}
                className="h-11 rounded-full bg-[#060606] px-7 text-[13.5px] font-semibold text-white shadow-[0_10px_24px_rgba(0,0,0,0.2)] hover:bg-[#1a1d20]"
              >
                Get Started Free
                <ArrowRight className="size-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>

      {/* Black matte rounded-top multi-column footer */}
      <footer className="dark-footer-texture rounded-t-[34px] bg-[#050505] px-6 pt-14 pb-10 text-white sm:px-10 sm:pt-16">
        <div className="mx-auto max-w-[1160px]">
          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3 lg:grid-cols-5">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <h3 className="border-b border-white/12 pb-3 text-[11.5px] font-bold tracking-[0.06em] text-white uppercase">
                  {col.heading}
                </h3>
                <ul className="mt-4 space-y-2.5 text-[13.5px] text-white/75">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="transition-colors hover:text-white"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">
            <a href="#top" aria-label="StudyFlow home" className="opacity-95 hover:opacity-100">
              <StudyFlowWordmark tone="light" height={20} />
            </a>
            <p className="text-[12.5px] text-white/50">
              © 2026 StudyFlow · Upload once. Zero prompts.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

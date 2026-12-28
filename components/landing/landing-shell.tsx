"use client";

import * as React from "react";
import { Upload } from "lucide-react";
import { Button } from "@/components/ui/button";
import { AccessDialog } from "./access-dialog";
import { EditorialQuote } from "./editorial-quote";
import { FeatureCards } from "./feature-cards";
import { Footer } from "./footer";
import { Navbar } from "./navbar";
import { PricingSection } from "./pricing-section";
import { HeroPaperCollage, SkyBackdrop } from "./sky-backdrop";
import { TestimonialsCarousel } from "./testimonials-carousel";
import { WorkspacePreview } from "./workspace-preview";

export function LandingShell() {
  const [dialogOpen, setDialogOpen] = React.useState(false);
  const [dialogMode, setDialogMode] = React.useState<"login" | "signup">("signup");
  const [dialogContext, setDialogContext] = React.useState<string | undefined>();

  function handleOpenAccess(mode: "login" | "signup", contextLabel?: string) {
    setDialogMode(mode);
    setDialogContext(contextLabel);
    setDialogOpen(true);
  }

  return (
    <div id="top" className="min-h-screen w-full overflow-x-clip bg-[#b6dff6]">
      <Navbar onOpenAccess={handleOpenAccess} />

      {/* Hero sky band with 3D volumetric clouds, torn-paper collage, and workspace preview */}
      <section className="relative flex flex-col pt-20 pb-0 sm:pt-24">
        <SkyBackdrop variant="hero" />
        <HeroPaperCollage />

        <div className="relative z-10 mx-auto max-w-4xl px-6 pt-12 pb-12 text-center sm:pt-18 sm:pb-14">
          <h1 className="font-serif text-[clamp(2.5rem,5.7vw,4.55rem)] leading-[1.09] font-normal tracking-[-0.03em] text-[#0b0f14] text-balance">
            Upload your{" "}
            <span className="text-[#175987]">syllabus</span> &amp;{" "}
            <span className="text-[#1d6573]">resume.</span>
            <br />
            Zero prompts —{" "}
            <span className="text-[#1c5ca1]">plan,</span>{" "}
            <span className="text-[#3c4e8c]">prove,</span>
            <br className="hidden sm:block" /> and stay{" "}
            <span className="text-[#2f4566]">role ready.</span>
          </h1>

          <p className="mx-auto mt-5 max-w-xl text-[15.5px] leading-relaxed text-[#294054] sm:text-[17px]">
            No prompt writing or typing required. Drop your files and StudyFlow
            automatically builds your{" "}
            <span className="font-semibold text-[#175987]">Pace</span> plan,{" "}
            <span className="font-semibold text-[#3c4e8c]">Prove</span> checks,{" "}
            <span className="font-semibold text-[#2d587c]">Momentum</span>{" "}
            streaks, and{" "}
            <span className="font-semibold text-[#1d6573]">Role Ready</span> gap
            map.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-2.5">
            <Button
              type="button"
              onClick={() => {
                const el = document.getElementById("workspace");
                el?.scrollIntoView({ behavior: "smooth", block: "center" });
              }}
              className="h-11 rounded-full border border-white/85 bg-[#e8f4fc]/92 px-7 text-[14.5px] font-semibold text-[#0b0f14] shadow-[0_10px_26px_rgba(32,96,142,0.16),inset_0_1px_0_rgba(255,255,255,0.92)] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:bg-white"
            >
              <Upload className="size-4" />
              Upload Syllabus &amp; Resume
            </Button>
            <span className="text-[12.5px] font-medium text-[#354e63]">
              Zero prompts · Drop PDFs for instant analysis preview
            </span>
          </div>
        </div>

        <div className="relative z-10">
          <WorkspacePreview />
        </div>
      </section>

      {/* Soft 3D clouds sky band with 4 feature cards, quote, and testimonial carousel */}
      <div className="relative">
        <SkyBackdrop variant="soft" />

        <div className="relative z-10">
          <FeatureCards onOpenAccess={handleOpenAccess} />
          <EditorialQuote />
          <TestimonialsCarousel />
        </div>
      </div>

      {/* Warm cream pricing band mirroring Free + black Plus cards */}
      <PricingSection onOpenAccess={handleOpenAccess} />

      {/* Sage-green textured CTA banner + rounded black multi-column footer */}
      <Footer onOpenAccess={handleOpenAccess} />

      <AccessDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        mode={dialogMode}
        contextLabel={dialogContext}
      />
    </div>
  );
}

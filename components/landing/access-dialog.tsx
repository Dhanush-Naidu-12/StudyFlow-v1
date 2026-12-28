"use client";

import * as React from "react";
import { CheckCircle2, ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { StudyFlowAppIcon } from "./studyflow-logo";

interface AccessDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  mode: "login" | "signup";
  contextLabel?: string;
}

/**
 * Pure UI landing-page preview modal mirroring the frosted pale-sky card
 * aesthetic from the reference screenshots. No backend auth is performed.
 */
export function AccessDialog({
  open,
  onOpenChange,
  mode,
  contextLabel,
}: AccessDialogProps) {
  const [email, setEmail] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);

  const hasEmail = email.trim().length > 0 && email.includes("@");

  function handleOpenChange(next: boolean) {
    onOpenChange(next);
    if (!next) {
      setTimeout(() => {
        setSubmitted(false);
        setEmail("");
      }, 150);
    }
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!hasEmail) return;
    setSubmitted(true);
  }

  return (
    <Dialog open={open} onOpenChange={handleOpenChange}>
      <DialogContent
        showCloseButton={true}
        className="frosted-sky-card overflow-visible rounded-[28px] border-white/85 p-0 text-[#0b0f14] ring-0 sm:max-w-[420px]"
      >
        {/* Perched app icon matching the reference auth cards */}
        <div className="pointer-events-none absolute -top-6 left-1/2 -translate-x-1/2">
          <StudyFlowAppIcon />
        </div>

        <div className="px-7 pt-12 pb-8 sm:px-9">
          {!submitted ? (
            <>
              <div className="text-center">
                <DialogTitle className="font-sans text-[22px] font-semibold tracking-[-0.02em] text-[#0b0f14]">
                  {mode === "login"
                    ? "Welcome back to StudyFlow"
                    : "Welcome to StudyFlow"}
                </DialogTitle>
                <DialogDescription className="mt-1.5 text-[14px] leading-relaxed text-[#5c6f82]">
                  {contextLabel
                    ? `Preview ${contextLabel} — upload your syllabus & resume with zero prompts.`
                    : "Just upload your syllabus & resume. No prompt writing needed."}
                </DialogDescription>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-3">
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your Email"
                  autoComplete="email"
                  aria-label="Email address"
                  className="h-11 rounded-[12px] border-[#c8dce9] bg-[#dcebf4]/75 px-3.5 text-[14px] text-[#0b0f14] placeholder:text-[#7c90a2] focus-visible:border-[#0a84ff] focus-visible:ring-[#0a84ff]/20"
                />
                <Button
                  type="submit"
                  disabled={!hasEmail}
                  className={
                    hasEmail
                      ? "h-11 w-full rounded-[12px] bg-[#0a84ff] text-[14px] font-semibold text-white shadow-[0_6px_18px_rgba(10,132,255,0.28)] hover:bg-[#0073e6] disabled:opacity-100"
                      : "h-11 w-full rounded-[12px] bg-[#9ac8f6] text-[14px] font-semibold text-white hover:bg-[#9ac8f6] disabled:opacity-100"
                  }
                >
                  Continue
                </Button>
              </form>

              <p className="mt-6 text-center text-[12px] leading-relaxed text-[#6b7f92]">
                Landing page UI preview only. Account creation and sign-in are
                not connected yet.
              </p>
            </>
          ) : (
            <div className="py-2 text-center">
              <div className="mx-auto mb-3.5 flex size-11 items-center justify-center rounded-full bg-[#0a84ff]/12 text-[#0a84ff]">
                <CheckCircle2 className="size-5" />
              </div>
              <DialogTitle className="font-sans text-[20px] font-semibold tracking-[-0.02em] text-[#0b0f14]">
                You’re previewing StudyFlow
              </DialogTitle>
              <DialogDescription className="mt-2 text-[14px] leading-relaxed text-[#5c6f82]">
                We noted{" "}
                <span className="font-medium text-[#0b0f14]">{email}</span> in
                this UI demo. Explore Pace, Prove, Momentum, and Role Ready
                right on the page.
              </DialogDescription>
              <div className="mt-6 flex items-center justify-center gap-2.5">
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setSubmitted(false)}
                  className="h-10 rounded-full px-4 text-[13.5px] font-medium text-[#4a5e70] hover:bg-white/60 hover:text-[#0b0f14]"
                >
                  <ArrowLeft className="size-3.5" />
                  Back
                </Button>
                <Button
                  type="button"
                  onClick={() => handleOpenChange(false)}
                  className="h-10 rounded-full bg-[#0a0b0d] px-6 text-[13.5px] font-medium text-white hover:bg-[#1c2026]"
                >
                  Explore page
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}

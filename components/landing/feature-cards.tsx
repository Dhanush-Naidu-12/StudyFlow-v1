"use client";

import * as React from "react";
import {
  CheckCircle2,
  Pause,
  Play,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  EXIT_CHECK_PROMPT,
  MOMENTUM_WEEK,
  PACE_SYLLABUS_ITEMS,
  ROLE_READY_GAPS,
} from "./data";

interface FeatureCardsProps {
  onOpenAccess: (mode: "login" | "signup", contextLabel?: string) => void;
}

/**
 * Calm rounded white cards resting directly on the textured sky-blue canvas,
 * mirroring the Desktop / Mobile cards rhythm from the uploaded reference image.
 */
export function FeatureCards({ onOpenAccess }: FeatureCardsProps) {
  return (
    <section
      aria-label="StudyFlow core features"
      className="relative mx-auto w-full max-w-[1060px] px-4 pt-16 pb-6 sm:px-6 sm:pt-24"
    >
      <div className="mb-10 text-center sm:mb-14">
        <h2 className="font-serif text-[clamp(2.1rem,4vw,3.1rem)] leading-[1.12] font-normal tracking-[-0.025em] text-[#0b0f14]">
          Four calm modules, nothing extra
        </h2>
        <p className="mx-auto mt-3 max-w-xl text-[15.5px] leading-relaxed text-[#384c5e]">
          Everything you need to stay on schedule, verify focus, keep momentum,
          and walk into interviews ready.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <PaceCard onOpen={() => onOpenAccess("signup", "Pace")} />
        <ProveCard onOpen={() => onOpenAccess("signup", "Prove")} />
        <MomentumCard onOpen={() => onOpenAccess("signup", "Momentum")} />
        <RoleReadyCard onOpen={() => onOpenAccess("signup", "Role Ready")} />
      </div>
    </section>
  );
}

function FeatureShell({
  id,
  title,
  subtitle,
  accentClass,
  ctaLabel,
  onOpen,
  children,
}: {
  id: string;
  title: string;
  subtitle: string;
  accentClass: string;
  ctaLabel: string;
  onOpen: () => void;
  children: React.ReactNode;
}) {
  return (
    <Card
      id={id}
      className="scroll-mt-24 justify-between gap-0 rounded-[28px] border border-white/85 bg-white p-6 text-[#0b0f14] shadow-[0_24px_56px_rgba(32,92,136,0.12),0_4px_14px_rgba(32,92,136,0.06)] ring-0 sm:p-8"
    >
      <div>
        <CardHeader className="gap-1.5 p-0">
          <div className="flex items-center justify-between gap-3">
            <h3 className="font-serif text-[34px] leading-[1.1] font-normal tracking-[-0.025em] text-[#0b0f14]">
              {title}
            </h3>
            <span
              className={cn("size-2.5 shrink-0 rounded-full", accentClass)}
              aria-hidden="true"
            />
          </div>
          <p className="text-[14.5px] leading-relaxed text-[#546778]">
            {subtitle}
          </p>
        </CardHeader>

        <CardContent className="mt-6 p-0">{children}</CardContent>
      </div>

      <div className="mt-7 flex items-center justify-between border-t border-[#eef1f5] pt-5">
        <span className="text-[12.5px] font-medium text-[#647687]">
          Included in StudyFlow
        </span>
        <Button
          type="button"
          onClick={onOpen}
          className="h-9 rounded-full bg-[#0a0b0d] px-5 text-[13px] font-semibold text-white hover:bg-[#1e232a]"
        >
          {ctaLabel}
        </Button>
      </div>
    </Card>
  );
}

function PaceCard({ onOpen }: { onOpen: () => void }) {
  const [checkedIds, setCheckedIds] = React.useState<string[]>(() =>
    PACE_SYLLABUS_ITEMS.filter((i) => i.defaultDone).map((i) => i.id)
  );

  const percent = Math.round(
    (checkedIds.length / PACE_SYLLABUS_ITEMS.length) * 100
  );

  function toggleItem(id: string) {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }

  return (
    <FeatureShell
      id="pace"
      title="Pace"
      subtitle="Date-bound syllabus planner"
      accentClass="bg-[#ea6d74]"
      ctaLabel="Plan syllabus"
      onOpen={onOpen}
    >
      <div className="mb-4 rounded-2xl border border-[#f5d3d5] bg-[#fffafa] px-4 py-3">
        <Progress value={percent} className="gap-2">
          <span className="text-[12.5px] font-medium text-[#3b4b59]">
            Target exam · Jan 18
          </span>
          <span className="ml-auto font-mono text-[12.5px] font-semibold text-[#c4454e] tabular-nums">
            {percent}%
          </span>
        </Progress>
      </div>

      <ul className="divide-y divide-[#eef1f5]">
        {PACE_SYLLABUS_ITEMS.map((item) => {
          const isChecked = checkedIds.includes(item.id);
          return (
            <li
              key={item.id}
              className="flex items-center justify-between gap-3 py-3"
            >
              <label className="flex cursor-pointer items-center gap-3">
                <Checkbox
                  checked={isChecked}
                  onCheckedChange={() => toggleItem(item.id)}
                  className="data-checked:border-[#ea6d74] data-checked:bg-[#ea6d74]"
                />
                <span
                  className={cn(
                    "text-[13.5px] transition-colors",
                    isChecked
                      ? "text-[#80909e] line-through"
                      : "font-medium text-[#111c26]"
                  )}
                >
                  {item.topic}
                </span>
              </label>
              <Badge
                variant="secondary"
                className="shrink-0 rounded-full bg-[#f3f6f9] px-2.5 text-[11px] font-medium text-[#4d5f70] tabular-nums"
              >
                {item.date}
              </Badge>
            </li>
          );
        })}
      </ul>
    </FeatureShell>
  );
}

function ProveCard({ onOpen }: { onOpen: () => void }) {
  const INITIAL_SECONDS = 25 * 60;
  const [secondsLeft, setSecondsLeft] = React.useState(INITIAL_SECONDS);
  const [isRunning, setIsRunning] = React.useState(false);
  const [showExitCheck, setShowExitCheck] = React.useState(false);
  const [selectedOption, setSelectedOption] = React.useState<number | null>(null);

  React.useEffect(() => {
    if (!isRunning) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          setShowExitCheck(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRunning]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const isCorrect = selectedOption === EXIT_CHECK_PROMPT.correctIndex;

  return (
    <FeatureShell
      id="prove"
      title="Prove"
      subtitle="Focus timer + 60-second exit check"
      accentClass="bg-[#3b82f6]"
      ctaLabel="Start focus"
      onOpen={onOpen}
    >
      <div className="rounded-2xl border border-[#e3e8ee] bg-[#f8fbfe] p-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-[11.5px] font-medium tracking-wide text-[#5d7184] uppercase">
              Focus block
            </p>
            <p className="mt-0.5 font-mono text-[38px] leading-none font-semibold tracking-tight text-[#0b0f14] tabular-nums">
              {mins}:{secs}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <Button
              type="button"
              onClick={() => setIsRunning((r) => !r)}
              className="h-9 rounded-full bg-[#0a0b0d] px-4 text-[12.5px] font-semibold text-white hover:bg-[#1e232a]"
            >
              {isRunning ? (
                <>
                  <Pause className="size-3.5" /> Pause
                </>
              ) : (
                <>
                  <Play className="size-3.5" /> Start
                </>
              )}
            </Button>
            <Button
              type="button"
              variant="outline"
              size="icon"
              aria-label="Reset timer"
              onClick={() => {
                setIsRunning(false);
                setSecondsLeft(INITIAL_SECONDS);
              }}
              className="size-9 rounded-full border-[#d6dfe8] bg-white text-[#415364] hover:bg-[#f0f4f8]"
            >
              <RotateCcw className="size-3.5" />
            </Button>
          </div>
        </div>

        <Separator className="my-4 bg-[#e4ebf1]" />

        <div className="flex items-center justify-between gap-2">
          <span className="text-[13px] font-medium text-[#1b2a38]">
            60-second exit check
          </span>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => {
              setShowExitCheck((s) => !s);
              setSelectedOption(null);
            }}
            className="h-7 rounded-full px-3 text-[12px] font-medium text-[#2563eb] hover:bg-[#e7f1fd] hover:text-[#1d4ed8]"
          >
            {showExitCheck ? "Hide check" : "Preview prompt"}
          </Button>
        </div>

        {showExitCheck && (
          <div className="mt-3 space-y-2">
            <p className="text-[12.5px] leading-relaxed font-medium text-[#1f3040]">
              {EXIT_CHECK_PROMPT.question}
            </p>
            <div className="space-y-1.5">
              {EXIT_CHECK_PROMPT.options.map((opt, idx) => {
                const chosen = selectedOption === idx;
                const right = idx === EXIT_CHECK_PROMPT.correctIndex;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedOption(idx)}
                    className={cn(
                      "w-full rounded-xl border px-3 py-2 text-left text-[12px] leading-snug transition-colors",
                      !chosen &&
                        "border-[#e1e8ef] bg-white text-[#334454] hover:border-[#b7cde4]",
                      chosen &&
                        right &&
                        "border-[#7cc491] bg-[#eefaf1] text-[#1c5c33]",
                      chosen &&
                        !right &&
                        "border-[#f0b4b7] bg-[#fff4f4] text-[#8f2e34]"
                    )}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
            {selectedOption !== null && (
              <p
                className={cn(
                  "flex items-center gap-1.5 pt-0.5 text-[12px] font-medium",
                  isCorrect ? "text-[#1e6a3a]" : "text-[#9c3a40]"
                )}
              >
                {isCorrect && <CheckCircle2 className="size-3.5" />}
                {isCorrect
                  ? "Session verified and ready to count toward your streak."
                  : "Not quite — try the first option to verify recall."}
              </p>
            )}
          </div>
        )}
      </div>
    </FeatureShell>
  );
}

function MomentumCard({ onOpen }: { onOpen: () => void }) {
  return (
    <FeatureShell
      id="momentum"
      title="Momentum"
      subtitle="Verified streaks, shields, and earned discounts"
      accentClass="bg-[#d4a017]"
      ctaLabel="See rewards"
      onOpen={onOpen}
    >
      <div className="mb-4 rounded-2xl border border-[#f2e29a] bg-[#fffef5] p-4">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[12.5px] font-medium text-[#5c470b]">
            This week · verified check-ins
          </span>
          <Badge className="rounded-full bg-[#f5df7c] px-2.5 text-[11px] font-semibold text-[#473505] hover:bg-[#f5df7c]">
            14-day streak
          </Badge>
        </div>
        <div className="mt-3.5 grid grid-cols-7 gap-1.5">
          {MOMENTUM_WEEK.map((item, idx) => (
            <div
              key={`${item.day}-${idx}`}
              className={cn(
                "flex flex-col items-center justify-center rounded-xl py-2.5 text-[11px] font-semibold",
                item.status === "verified"
                  ? "bg-[#f8e79a]/80 text-[#4c3906]"
                  : "bg-[#dff0fc] text-[#175e8e]"
              )}
            >
              {item.status === "shield" ? (
                <ShieldCheck className="size-4" />
              ) : (
                <CheckCircle2 className="size-4" />
              )}
              <span className="mt-1">{item.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="divide-y divide-[#eef1f5]">
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="text-[13.5px] font-medium text-[#111c26]">
              Verified streaks
            </p>
            <p className="text-[12px] text-[#607282]">
              Counted only after a passed 60s exit check
            </p>
          </div>
          <span className="font-mono text-[13px] font-semibold text-[#0b0f14] tabular-nums">
            14 days
          </span>
        </div>
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="text-[13.5px] font-medium text-[#111c26]">
              Streak shields
            </p>
            <p className="text-[12px] text-[#607282]">
              Protects planned rest days automatically
            </p>
          </div>
          <Badge
            variant="secondary"
            className="rounded-full bg-[#e3f2fc] px-2.5 text-[11.5px] font-medium text-[#175e8e]"
          >
            2 active
          </Badge>
        </div>
        <div className="flex items-center justify-between py-3">
          <div>
            <p className="text-[13.5px] font-medium text-[#111c26]">
              Earned discounts
            </p>
            <p className="text-[12px] text-[#607282]">
              Consistent weeks unlock savings automatically
            </p>
          </div>
          <Badge className="rounded-full bg-[#0a0b0d] px-2.5 text-[11.5px] font-semibold text-white hover:bg-[#0a0b0d]">
            15% earned
          </Badge>
        </div>
      </div>
    </FeatureShell>
  );
}

function RoleReadyCard({ onOpen }: { onOpen: () => void }) {
  const [selectedGapId, setSelectedGapId] = React.useState(ROLE_READY_GAPS[0].id);
  const selectedGap =
    ROLE_READY_GAPS.find((g) => g.id === selectedGapId) ?? ROLE_READY_GAPS[0];

  return (
    <FeatureShell
      id="role-ready"
      title="Role Ready"
      subtitle="Resume/JD gap tracker & interview defense"
      accentClass="bg-[#2f9453]"
      ctaLabel="Track readiness"
      onOpen={onOpen}
    >
      <Tabs defaultValue="all" className="gap-3">
        <TabsList className="h-8 rounded-full bg-[#f1f5f3] p-0.5">
          <TabsTrigger
            value="all"
            className="rounded-full px-3 text-[12px] data-active:bg-white data-active:text-[#0b0f14]"
          >
            All
          </TabsTrigger>
          <TabsTrigger
            value="gap"
            className="rounded-full px-3 text-[12px] data-active:bg-white data-active:text-[#0b0f14]"
          >
            Gaps
          </TabsTrigger>
          <TabsTrigger
            value="strong"
            className="rounded-full px-3 text-[12px] data-active:bg-white data-active:text-[#0b0f14]"
          >
            Strong
          </TabsTrigger>
        </TabsList>

        {(["all", "gap", "strong"] as const).map((tab) => {
          const items =
            tab === "all"
              ? ROLE_READY_GAPS
              : ROLE_READY_GAPS.filter((g) => g.status === tab);

          return (
            <TabsContent key={tab} value={tab} className="space-y-2">
              {items.map((gap) => {
                const isSelected = gap.id === selectedGap.id;
                return (
                  <button
                    key={gap.id}
                    type="button"
                    onClick={() => setSelectedGapId(gap.id)}
                    className={cn(
                      "w-full rounded-xl border px-3.5 py-2.5 text-left transition-colors",
                      isSelected
                        ? "border-[#96cda0] bg-[#f4fbf5]"
                        : "border-[#ebeff2] bg-white hover:border-[#cdd8d0]"
                    )}
                  >
                    <div className="mb-1.5 flex items-center justify-between gap-2">
                      <span className="text-[13px] font-medium text-[#111c26]">
                        {gap.skill}
                      </span>
                      <span
                        className={cn(
                          "font-mono text-[11.5px] font-semibold tabular-nums",
                          gap.status === "gap"
                            ? "text-[#9c6311]"
                            : "text-[#21703e]"
                        )}
                      >
                        {gap.progress}%
                      </span>
                    </div>
                    <div className="h-1.5 overflow-hidden rounded-full bg-[#e6eeea]">
                      <div
                        className={cn(
                          "h-full rounded-full transition-all",
                          gap.status === "gap" ? "bg-[#e2a93b]" : "bg-[#2f9453]"
                        )}
                        style={{ width: `${gap.progress}%` }}
                      />
                    </div>
                  </button>
                );
              })}
            </TabsContent>
          );
        })}
      </Tabs>

      <div className="mt-4 rounded-2xl border border-[#cce5d1] bg-[#f7fcf8] px-4 py-3">
        <div className="flex items-center gap-1.5 text-[11.5px] font-semibold text-[#236b3c]">
          <Sparkles className="size-3.5" />
          Interview defense prompt
        </div>
        <p className="mt-1 text-[12.5px] leading-relaxed text-[#294031]">
          “{selectedGap.prompt}”
        </p>
      </div>
    </FeatureShell>
  );
}

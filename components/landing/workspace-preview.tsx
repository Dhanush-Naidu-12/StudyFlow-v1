"use client";

import * as React from "react";
import {
  Briefcase,
  CalendarClock,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  FileText,
  Flame,
  LayoutGrid,
  List,
  PanelLeft,
  Plus,
  Search,
  ShieldCheck,
  Sparkles,
  Timer,
  Upload,
} from "lucide-react";
import { cn } from "cn";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import {
  FEATURES,
  MOMENTUM_WEEK,
  PACE_SYLLABUS_ITEMS,
  ROLE_READY_GAPS,
  type FeatureId,
} from "./data";

type PreviewView = "all" | FeatureId;

const FEATURE_ICONS: Record<FeatureId, React.ComponentType<{ className?: string }>> = {
  pace: CalendarClock,
  prove: Timer,
  momentum: Flame,
  "role-ready": Briefcase,
};

/**
 * Centered macOS-inspired workspace window rising above the hero paper collage,
 * showcasing StudyFlow's exact 4 modules with pastel-bordered cards.
 */
export function WorkspacePreview() {
  const [activeView, setActiveView] = React.useState<PreviewView>("all");
  const [layoutMode, setLayoutMode] = React.useState<"grid" | "list">("grid");
  const [syllabusFile, setSyllabusFile] = React.useState<string | null>(null);
  const [resumeFile, setResumeFile] = React.useState<string | null>(null);
  const syllabusInputRef = React.useRef<HTMLInputElement>(null);
  const resumeInputRef = React.useRef<HTMLInputElement>(null);

  const activeFeature = FEATURES.find((f) => f.id === activeView);

  return (
    <div
      id="workspace"
      className="relative mx-auto w-full max-w-[980px] scroll-mt-24 px-4 sm:px-6"
    >
      <div className="paper-card-shadow overflow-hidden rounded-[22px] border border-white/90 bg-white/95 backdrop-blur-md">
        {/* macOS Top Window Bar */}
        <div className="flex h-11 items-center justify-between border-b border-[#e9edf2] bg-[#fafbfc] px-4">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5" aria-hidden="true">
              <span className="size-2.5 rounded-full bg-[#ff5f57]" />
              <span className="size-2.5 rounded-full bg-[#febc2e]" />
              <span className="size-2.5 rounded-full bg-[#28c840]" />
            </div>
            <div className="hidden items-center gap-1 text-[#9aa5b1] sm:flex">
              <PanelLeft className="size-3.5" />
              <ChevronLeft className="size-3.5" />
              <ChevronRight className="size-3.5" />
            </div>
          </div>

          <div className="flex items-center gap-2 rounded-full border border-[#e3e8ee] bg-white px-3.5 py-1 text-[11.5px] font-medium text-[#5c6c7c] shadow-[0_1px_2px_rgba(15,23,42,0.03)]">
            <Search className="size-3 text-[#8a98a8]" />
            <span>{activeFeature ? activeFeature.name : "All Modules"}</span>
          </div>

          <div className="flex items-center gap-1">
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label="Grid preview"
              onClick={() => setLayoutMode("grid")}
              className={cn(
                "rounded-md text-[#7b8996] hover:bg-[#eef2f6] hover:text-[#0b0f14]",
                layoutMode === "grid" && "bg-[#eef2f6] text-[#0b0f14]"
              )}
            >
              <LayoutGrid className="size-3.5" />
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              aria-label="List preview"
              onClick={() => setLayoutMode("list")}
              className={cn(
                "rounded-md text-[#7b8996] hover:bg-[#eef2f6] hover:text-[#0b0f14]",
                layoutMode === "list" && "bg-[#eef2f6] text-[#0b0f14]"
              )}
            >
              <List className="size-3.5" />
            </Button>
          </div>
        </div>

        {/* Window Body */}
        <div className="flex min-h-[310px] sm:min-h-[340px]">
          {/* Left Workspace Sidebar */}
          <aside className="hidden w-[196px] shrink-0 flex-col border-r border-[#edf0f4] bg-[#fbfcfd] p-3 md:flex">
            <div className="mb-2 flex items-center gap-2 rounded-lg bg-[#fef6d8] px-2.5 py-1.5 text-[12px] font-semibold text-[#5b4810]">
              <Sparkles className="size-3.5 text-[#c89614]" />
              <span>My Study Space</span>
            </div>

            <div className="mt-1 space-y-0.5">
              <button
                type="button"
                onClick={() => setActiveView("all")}
                className={cn(
                  "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] font-medium transition-colors",
                  activeView === "all"
                    ? "bg-[#eef2f6] text-[#0b0f14]"
                    : "text-[#586878] hover:bg-[#f1f4f8] hover:text-[#0b0f14]"
                )}
              >
                <LayoutGrid className="size-3.5" />
                <span>All Modules</span>
              </button>

              {FEATURES.map((feature) => {
                const Icon = FEATURE_ICONS[feature.id];
                const isSelected = activeView === feature.id;
                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => setActiveView(feature.id)}
                    className={cn(
                      "flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-[12.5px] font-medium transition-colors",
                      isSelected
                        ? "bg-[#eef2f6] text-[#0b0f14]"
                        : "text-[#586878] hover:bg-[#f1f4f8] hover:text-[#0b0f14]"
                    )}
                  >
                    <Icon className="size-3.5 shrink-0" />
                    <span>{feature.name}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-auto border-t border-[#edf0f4] pt-3 text-[11px] text-[#8392a1]">
              <span className="font-medium text-[#526272]">4 core modules</span>
              <p className="mt-0.5">Calm daily workflow</p>
            </div>
          </aside>

          {/* Main Workspace Canvas */}
          <div className="flex-1 bg-white p-4 sm:p-5">
            {/* Compact mobile tabs */}
            <div className="mb-3 flex items-center gap-1.5 overflow-x-auto pb-1 md:hidden">
              <button
                type="button"
                onClick={() => setActiveView("all")}
                className={cn(
                  "shrink-0 rounded-full px-3 py-1 text-[12px] font-medium transition-colors",
                  activeView === "all"
                    ? "bg-[#0a0b0d] text-white"
                    : "bg-[#f2f5f8] text-[#4e6070]"
                )}
              >
                All
              </button>
              {FEATURES.map((feature) => (
                <button
                  key={feature.id}
                  type="button"
                  onClick={() => setActiveView(feature.id)}
                  className={cn(
                    "shrink-0 rounded-full px-3 py-1 text-[12px] font-medium transition-colors",
                    activeView === feature.id
                      ? "bg-[#0a0b0d] text-white"
                      : "bg-[#f2f5f8] text-[#4e6070]"
                  )}
                >
                  {feature.name}
                </button>
              ))}
            </div>

            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="flex size-6 items-center justify-center rounded-full border border-[#d6dde5] bg-white text-[#0b0f14]">
                  <Plus className="size-3.5" />
                </span>
                <h2 className="font-sans text-[17px] font-semibold tracking-[-0.02em] text-[#0b0f14]">
                  {activeFeature ? activeFeature.name : "StudyFlow"}
                </h2>
              </div>
              {activeFeature ? (
                <button
                  type="button"
                  onClick={() => setActiveView("all")}
                  className="text-[12px] font-medium text-[#526577] transition-colors hover:text-[#0b0f14]"
                >
                  Back to all
                </button>
              ) : (
                <Badge
                  variant="secondary"
                  className="rounded-full bg-[#eef5fb] px-2.5 text-[11px] font-medium text-[#2c4e6c]"
                >
                  No prompts needed
                </Badge>
              )}
            </div>

            {/* Zero-prompt upload bar (local UI preview only) */}
            <div className="mb-3.5 grid grid-cols-1 gap-2 rounded-[16px] border border-dashed border-[#c9dae8] bg-[#f7fbff] p-2.5 sm:grid-cols-2">
              <input
                ref={syllabusInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                className="hidden"
                aria-label="Upload syllabus file"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setSyllabusFile(file.name);
                }}
              />
              <button
                type="button"
                onClick={() => syllabusInputRef.current?.click()}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-colors",
                  syllabusFile
                    ? "border-[#f3b6b8] bg-[#fff8f8]"
                    : "border-white bg-white hover:border-[#f3b6b8]"
                )}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#fdeeee] text-[#c93f4b]">
                    {syllabusFile ? (
                      <FileText className="size-3.5" />
                    ) : (
                      <Upload className="size-3.5" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-semibold text-[#0b0f14]">
                      {syllabusFile ?? "Upload Syllabus"}
                    </p>
                    <p className="truncate text-[10.5px] text-[#6a7988]">
                      {syllabusFile
                        ? "Selected · preview ready for Pace"
                        : "PDF or DOC · auto-builds Pace plan"}
                    </p>
                  </div>
                </div>
                {syllabusFile && (
                  <CheckCircle2 className="size-4 shrink-0 text-[#c93f4b]" />
                )}
              </button>

              <input
                ref={resumeInputRef}
                type="file"
                accept=".pdf,.doc,.docx,.txt"
                className="hidden"
                aria-label="Upload resume file"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) setResumeFile(file.name);
                }}
              />
              <button
                type="button"
                onClick={() => resumeInputRef.current?.click()}
                className={cn(
                  "flex items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-colors",
                  resumeFile
                    ? "border-[#a7d6b1] bg-[#f6fcf7]"
                    : "border-white bg-white hover:border-[#a7d6b1]"
                )}
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#eaf7ee] text-[#1e703d]">
                    {resumeFile ? (
                      <FileText className="size-3.5" />
                    ) : (
                      <Upload className="size-3.5" />
                    )}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-semibold text-[#0b0f14]">
                      {resumeFile ?? "Upload Resume"}
                    </p>
                    <p className="truncate text-[10.5px] text-[#6a7988]">
                      {resumeFile
                        ? "Selected · preview ready for Role Ready"
                        : "PDF or DOC · auto-maps JD gaps"}
                    </p>
                  </div>
                </div>
                {resumeFile && (
                  <CheckCircle2 className="size-4 shrink-0 text-[#1e703d]" />
                )}
              </button>
            </div>

            {activeView === "all" ? (
              <div
                className={cn(
                  "grid gap-3",
                  layoutMode === "grid"
                    ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-4"
                    : "grid-cols-1"
                )}
              >
                {/* Pace card — coral pink frame matching reference */}
                <button
                  type="button"
                  onClick={() => setActiveView("pace")}
                  className={cn(
                    "group flex flex-col rounded-[16px] border-[2px] border-[#f6a2a5] bg-[#fffcfc] p-3.5 text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(234,109,116,0.14)]",
                    layoutMode === "list" && "sm:flex-row sm:items-center sm:justify-between"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-[#0b0f14]">
                        Pace
                      </span>
                      <span className="size-2 rounded-full bg-[#ea6d74]" />
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#6a7988]">
                      Date-bound syllabus planner
                    </p>
                  </div>
                  <div className={cn("mt-3 space-y-1.5", layoutMode === "list" && "mt-0 flex items-center gap-3 space-y-0")}>
                    {PACE_SYLLABUS_ITEMS.slice(0, 3).map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center gap-1.5 text-[11px] text-[#354454]"
                      >
                        <span
                          className={cn(
                            "flex size-3.5 shrink-0 items-center justify-center rounded-[4px] border",
                            item.defaultDone
                              ? "border-[#ea6d74] bg-[#ea6d74] text-white"
                              : "border-[#d8dee6] bg-white"
                          )}
                        >
                          {item.defaultDone && <Check className="size-2.5" />}
                        </span>
                        <span className="truncate">{item.date} · {item.topic.split("·")[1]?.trim()}</span>
                      </div>
                    ))}
                  </div>
                </button>

                {/* Prove card — neutral stone frame matching reference */}
                <button
                  type="button"
                  onClick={() => setActiveView("prove")}
                  className={cn(
                    "group flex flex-col rounded-[16px] border-[2px] border-[#dfe3e8] bg-white p-3.5 text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(32,52,78,0.1)]",
                    layoutMode === "list" && "sm:flex-row sm:items-center sm:justify-between"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-[#0b0f14]">
                        Prove
                      </span>
                      <span className="size-2 rounded-full bg-[#3b82f6]" />
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#6a7988]">
                      Focus timer + 60s exit check
                    </p>
                  </div>
                  <div className={cn("mt-3 rounded-xl bg-[#f4f7fb] p-2.5", layoutMode === "list" && "mt-0 flex items-center gap-3")}>
                    <p className="font-mono text-[22px] font-semibold tracking-tight text-[#0b0f14] tabular-nums">
                      25:00
                    </p>
                    <p className="mt-0.5 text-[10.5px] text-[#5c6d7e]">
                      Exit check queued · 60 sec
                    </p>
                  </div>
                </button>

                {/* Momentum card — butter yellow frame matching reference */}
                <button
                  type="button"
                  onClick={() => setActiveView("momentum")}
                  className={cn(
                    "group flex flex-col rounded-[16px] border-[2px] border-[#f0d978] bg-[#fffef7] p-3.5 text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(212,160,23,0.16)]",
                    layoutMode === "list" && "sm:flex-row sm:items-center sm:justify-between"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-[#0b0f14]">
                        Momentum
                      </span>
                      <span className="size-2 rounded-full bg-[#d4a017]" />
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#6a7988]">
                      Verified streaks, shields & discounts
                    </p>
                  </div>
                  <div className={cn("mt-3 space-y-2", layoutMode === "list" && "mt-0 flex items-center gap-4 space-y-0")}>
                    <div className="flex items-center gap-1">
                      {MOMENTUM_WEEK.map((d, i) => (
                        <span
                          key={`${d.day}-${i}`}
                          className={cn(
                            "flex size-5 items-center justify-center rounded-full text-[9.5px] font-semibold",
                            d.status === "verified"
                              ? "bg-[#f3d968] text-[#4c3906]"
                              : "bg-[#dff0fc] text-[#175e8e]"
                          )}
                        >
                          {d.status === "shield" ? (
                            <ShieldCheck className="size-3" />
                          ) : (
                            d.day
                          )}
                        </span>
                      ))}
                    </div>
                    <Badge
                      variant="secondary"
                      className="rounded-full bg-[#f8ecc0] text-[10.5px] font-semibold text-[#6e5008]"
                    >
                      14-day streak · 15% off
                    </Badge>
                  </div>
                </button>

                {/* Role Ready card — sage green frame matching reference */}
                <button
                  type="button"
                  onClick={() => setActiveView("role-ready")}
                  className={cn(
                    "group flex flex-col rounded-[16px] border-[2px] border-[#a2d3ab] bg-[#fafefa] p-3.5 text-left transition-all hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(47,148,83,0.14)]",
                    layoutMode === "list" && "sm:flex-row sm:items-center sm:justify-between"
                  )}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[13.5px] font-semibold text-[#0b0f14]">
                        Role Ready
                      </span>
                      <span className="size-2 rounded-full bg-[#2f9453]" />
                    </div>
                    <p className="mt-1 text-[11px] leading-snug text-[#6a7988]">
                      Resume/JD gap & defense
                    </p>
                  </div>
                  <div className={cn("mt-3 space-y-2", layoutMode === "list" && "mt-0 min-w-[200px]")}>
                    {ROLE_READY_GAPS.slice(0, 2).map((gap) => (
                      <div key={gap.id}>
                        <div className="mb-1 flex items-center justify-between text-[10.5px] text-[#354654]">
                          <span className="truncate">{gap.skill.split(" ")[0]}</span>
                          <span className="font-mono tabular-nums">{gap.progress}%</span>
                        </div>
                        <div className="h-1.5 overflow-hidden rounded-full bg-[#e4f0e6]">
                          <div
                            className="h-full rounded-full bg-[#3d9c5e]"
                            style={{ width: `${gap.progress}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </button>
              </div>
            ) : (
              <FocusedModulePreview featureId={activeView} />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function FocusedModulePreview({ featureId }: { featureId: FeatureId }) {
  const feature = FEATURES.find((f) => f.id === featureId)!;

  return (
    <div
      className={cn(
        "rounded-[18px] border-[2px] p-5",
        feature.accentBorder,
        feature.accentSurface
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="text-[14px] font-semibold text-[#0b0f14]">
            {feature.summary}
          </p>
          <p className="mt-0.5 text-[12px] text-[#607182]">
            Explore full interactive preview below in the {feature.name} card.
          </p>
        </div>
        <a
          href={feature.anchorHref}
          className="inline-flex h-8 items-center rounded-full bg-[#0a0b0d] px-4 text-[12px] font-medium text-white transition-colors hover:bg-[#1e232a]"
        >
          Jump to {feature.name}
        </a>
      </div>

      <div className="mt-4 divide-y divide-[#eaedf2] rounded-xl border border-[#eaedf2] bg-white px-4">
        {feature.rows.map((row) => (
          <div
            key={row.title}
            className="flex items-center justify-between gap-4 py-3"
          >
            <div>
              <p className="text-[13px] font-medium text-[#0b0f14]">
                {row.title}
              </p>
              <p className="text-[11.5px] text-[#667686]">{row.detail}</p>
            </div>
            <Badge
              variant="secondary"
              className="shrink-0 rounded-full bg-[#f1f4f8] px-2.5 text-[11px] font-medium text-[#2c3b49]"
            >
              {row.actionLabel}
            </Badge>
          </div>
        ))}
      </div>

      {featureId === "role-ready" && (
        <div className="mt-3">
          <Progress value={68} className="gap-1.5">
            <span className="text-[11.5px] font-medium text-[#37513d]">
              Overall JD readiness
            </span>
            <span className="ml-auto font-mono text-[11.5px] text-[#37513d] tabular-nums">
              68%
            </span>
          </Progress>
        </div>
      )}
    </div>
  );
}

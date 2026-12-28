"use client";

import * as React from "react";
import { cn } from "cn";

interface StudyFlowWordmarkProps {
  className?: string;
  tone?: "dark" | "light";
  height?: number;
}

/**
 * Geometric "StudyFlow" wordmark crafted in the same thick rounded tubular
 * silhouette and vertical metallic gradient as the reference SVG mark.
 */
export function StudyFlowWordmark({
  className,
  tone = "dark",
  height = 22,
}: StudyFlowWordmarkProps) {
  const uid = React.useId().replace(/:/g, "");
  const dotGradId = `${uid}-dot`;
  const textSize = Math.round(height * 1.05);
  const dotSize = Math.max(4, Math.round(height * 0.24));

  return (
    <span
      className={cn(
        "inline-flex items-start gap-0.5 leading-none select-none",
        className
      )}
    >
      <span
        style={{ fontSize: `${textSize}px` }}
        className={cn(
          "bg-clip-text font-logo font-extrabold tracking-[-0.045em] text-transparent",
          tone === "light"
            ? "bg-gradient-to-b from-white via-[#e6e8ec] to-[#a9adb3]"
            : "bg-gradient-to-b from-[#0b0f14] via-[#1c2836] to-[#4a5c6e]"
        )}
      >
        StudyFlow
      </span>
      <svg
        width={dotSize}
        height={dotSize}
        viewBox="0 0 8 8"
        fill="none"
        aria-hidden="true"
        className="mt-0.5 shrink-0"
      >
        <circle cx="4" cy="4" r="4" fill={`url(#${dotGradId})`} />
        <defs>
          <linearGradient
            id={dotGradId}
            x1="4"
            y1="0"
            x2="4"
            y2="8"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor={tone === "light" ? "#FFFFFF" : "#0B0F14"} />
            <stop offset="1" stopColor={tone === "light" ? "#ADADAD" : "#4A5C6E"} />
          </linearGradient>
        </defs>
      </svg>
    </span>
  );
}

/**
 * Single-letter "S" monogram badge matching the StudyFlow geometric logo style,
 * used in the layout icon and perched modal tile.
 */
export function StudyFlowSIcon({
  size = 28,
  tone = "light",
  className,
}: {
  size?: number;
  tone?: "light" | "dark";
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");
  const gradId = `${uid}-s`;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="StudyFlow S mark"
      className={cn("shrink-0", className)}
    >
      <path
        d="M32.5 14.5C31.2 11 27.8 9 23.6 9C18 9 14.6 12 14.6 16.2C14.6 20.6 18.4 22.1 24 23.4C29.1 24.5 33.4 26.2 33.4 31.4C33.4 35.9 29.4 39.2 23.7 39.2C18.6 39.2 14.9 36.8 13.7 32.8"
        stroke={`url(#${gradId})`}
        strokeWidth="7.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="38.5" cy="9" r="2.7" fill={`url(#${gradId})`} />
      <defs>
        <linearGradient
          id={gradId}
          x1="24"
          y1="6"
          x2="24"
          y2="42"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor={tone === "light" ? "#FFFFFF" : "#0B0F14"} />
          <stop offset="1" stopColor={tone === "light" ? "#ADADAD" : "#4A5C6E"} />
        </linearGradient>
      </defs>
    </svg>
  );
}

/**
 * Perched rounded squircle tile showing ONLY the single "S" letter mark.
 */
export function StudyFlowAppIcon({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "flex size-12 items-center justify-center rounded-[15px] bg-[#0b0f14] shadow-[0_12px_26px_rgba(16,38,60,0.28),0_2px_6px_rgba(16,38,60,0.14)] ring-2 ring-white/90",
        className
      )}
      aria-hidden="true"
    >
      <StudyFlowSIcon size={28} tone="light" />
    </div>
  );
}

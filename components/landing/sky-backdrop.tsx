import { cn } from "cn";

interface SkyBackdropProps {
  variant?: "hero" | "soft";
  className?: string;
}

/**
 * Layered calm 3D cloud geometry built from overlapping sculpted puffs with
 * warm sunlit tops, cool sky-blue ambient undersides, and soft drop shadows
 * so clouds visibly float in depth across the breeze sky.
 */
function FloatingCloud3D({
  className,
  scale = 1,
  opacity = 1,
}: {
  className?: string;
  scale?: number;
  opacity?: number;
}) {
  return (
    <div
      className={cn("relative h-[108px] w-[250px]", className)}
      style={{
        transform: `scale(${scale})`,
        opacity,
      }}
      aria-hidden="true"
    >
      {/* Ambient base cushion shadow floating under the cloud */}
      <div className="absolute right-7 bottom-2 left-7 h-9 rounded-full bg-[#6da5d3]/20 blur-xl" />

      {/* Back-left sculpted lobe */}
      <div className="cloud-puff-3d absolute bottom-5 left-3 size-[66px] rounded-full" />
      {/* Center tall crown puff */}
      <div className="cloud-puff-3d absolute top-1 left-[54px] size-[88px] rounded-full" />
      {/* Right-center rounded lobe */}
      <div className="cloud-puff-3d absolute top-4 right-[46px] size-[74px] rounded-full" />
      {/* Far-right wispy lobe */}
      <div className="cloud-puff-3d absolute right-2 bottom-5 size-[58px] rounded-full" />
      {/* Smooth horizontal belly uniting the puffs into a tactile 3D cloud */}
      <div className="cloud-puff-3d absolute right-5 bottom-4 left-6 h-[50px] rounded-full" />
      {/* Subtle sunlit top specular highlight */}
      <div className="absolute top-3 left-[70px] h-7 w-14 rounded-full bg-white/75 blur-[6px]" />
    </div>
  );
}

/**
 * Calm daylight sky backdrop with real multi-layered 3D floating clouds
 * drifting peacefully at parallax speeds.
 */
export function SkyBackdrop({
  variant = "hero",
  className,
}: SkyBackdropProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden select-none",
        className
      )}
      aria-hidden="true"
    >
      {/* Serene depth sky gradient */}
      <div
        className={cn(
          "absolute inset-0",
          variant === "hero"
            ? "bg-gradient-to-b from-[#7fc2ec] via-[#aad8f4] to-[#d9eefb]"
            : "bg-gradient-to-b from-[#a7d7f2] via-[#c7e6f9] to-[#edf6fc]"
        )}
      />

      {/* Soft sunlit atmospheric radial glow high in the sky */}
      <div className="absolute -top-24 left-1/2 h-[420px] w-[960px] -translate-x-1/2 rounded-full bg-white/25 blur-3xl" />

      {variant === "hero" ? (
        <>
          {/* Distant drifting breeze clouds (slow, soft, smaller) */}
          <div
            className="cloud-drift-slow absolute top-[12%] left-0"
            style={{ animationDelay: "-12s" }}
          >
            <FloatingCloud3D scale={0.58} opacity={0.62} />
          </div>
          <div
            className="cloud-drift-reverse absolute top-[32%] left-0"
            style={{ animationDelay: "-24s" }}
          >
            <FloatingCloud3D scale={0.7} opacity={0.56} />
          </div>

          {/* Mid-layer drifting cloud crossing peacefully behind hero */}
          <div
            className="cloud-drift-mid absolute top-[18%] left-0"
            style={{ animationDelay: "-38s" }}
          >
            <FloatingCloud3D scale={0.85} opacity={0.74} />
          </div>

          {/* Foreground 3D sculpted clouds softly swaying along outer edges */}
          <div className="cloud-sway-a absolute top-[15%] -left-16 sm:-left-10">
            <FloatingCloud3D scale={1.18} opacity={0.96} />
          </div>
          <div className="cloud-sway-b absolute top-[9%] -right-16 sm:-right-8">
            <FloatingCloud3D scale={1.25} opacity={0.95} />
          </div>
          <div className="cloud-sway-a absolute top-[43%] -right-24 sm:-right-12" style={{ animationDelay: "-5s" }}>
            <FloatingCloud3D scale={0.96} opacity={0.88} />
          </div>
          <div className="cloud-sway-b absolute top-[47%] -left-24 sm:-left-14" style={{ animationDelay: "-9s" }}>
            <FloatingCloud3D scale={0.9} opacity={0.84} />
          </div>

          {/* Gentle horizon mist connecting seamlessly to next band */}
          <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#a7d7f2]/75 to-transparent" />
        </>
      ) : (
        <>
          {/* Soft calm clouds drifting peacefully behind feature cards & carousel */}
          <div
            className="cloud-drift-slow absolute top-[6%] left-0"
            style={{ animationDelay: "-20s" }}
          >
            <FloatingCloud3D scale={0.72} opacity={0.58} />
          </div>
          <div
            className="cloud-drift-reverse absolute top-[54%] left-0"
            style={{ animationDelay: "-14s" }}
          >
            <FloatingCloud3D scale={0.92} opacity={0.62} />
          </div>
          <div className="cloud-sway-b absolute top-[22%] -left-20">
            <FloatingCloud3D scale={1.08} opacity={0.86} />
          </div>
          <div className="cloud-sway-a absolute top-[72%] -right-16">
            <FloatingCloud3D scale={1.15} opacity={0.88} />
          </div>
          <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#a7d7f2]/55 to-transparent" />
        </>
      )}

      {/* Subtle matte tactile paper softness */}
      <div className="sky-paper-grain absolute inset-0 opacity-45" />
    </div>
  );
}

/**
 * Editorial torn-paper collage & faint blueprint arcs positioned behind
 * the hero StudyFlow workspace window.
 */
export function HeroPaperCollage() {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-0 h-[430px] overflow-hidden select-none sm:h-[490px]"
      aria-hidden="true"
    >
      {/* Delicate architectural wireframe arcs behind the paper stack */}
      <svg
        viewBox="0 0 1440 460"
        fill="none"
        preserveAspectRatio="xMidYMax slice"
        className="absolute inset-x-0 bottom-20 h-[340px] w-full opacity-40"
      >
        <path
          d="M120 260V125H310C310 198 250 260 175 260H120Z"
          stroke="#1e3a52"
          strokeWidth="0.9"
          strokeOpacity="0.24"
        />
        <path
          d="M360 125H540V260H360V125Z"
          stroke="#1e3a52"
          strokeWidth="0.9"
          strokeOpacity="0.18"
        />
        <path
          d="M900 260V125H1060C1060 200 998 260 924 260H900Z"
          stroke="#1e3a52"
          strokeWidth="0.9"
          strokeOpacity="0.2"
        />
        <path
          d="M1145 125H1330V260H1145V125Z"
          stroke="#1e3a52"
          strokeWidth="0.9"
          strokeOpacity="0.24"
        />
      </svg>

      {/* Subtle white spiral-punched torn loose-leaf paper ribbon (left) */}
      <svg
        viewBox="0 0 640 160"
        fill="none"
        className="absolute bottom-[132px] -left-6 w-[58%] max-w-[680px] drop-shadow-[0_12px_20px_rgba(29,76,112,0.08)] sm:bottom-[168px]"
      >
        <path
          d="M0 78L24 72L42 82L64 70L92 78L116 66L144 74L174 62L204 71L234 58L268 68L302 54L336 64L370 50L404 60L440 46L478 58L516 44L552 54L590 42L624 50L640 140L0 160Z"
          fill="#fbfdff"
        />
        {Array.from({ length: 13 }).map((_, idx) => {
          const x = 18 + idx * 46;
          const y = 92 - idx * 2.2;
          return (
            <path
              key={x}
              d={`M${x} ${y} C${x + 12} ${y - 22} ${x + 28} ${y - 20} ${x + 26} ${y + 2} L${x + 18} ${y + 6} C${x + 18} ${y - 8} ${x + 10} ${y - 8} ${x + 6} ${y + 4} Z`}
              fill="#b8e0f6"
              fillOpacity="0.88"
            />
          );
        })}
      </svg>

      {/* Soft periwinkle torn paper hill rising on lower left */}
      <svg
        viewBox="0 0 640 240"
        fill="none"
        className="absolute -bottom-2 -left-10 w-[56%] max-w-[650px] drop-shadow-[0_10px_28px_rgba(36,68,128,0.12)]"
      >
        <path
          d="M0 102L36 86L72 96L108 72L148 82L186 58L228 66L266 44L308 58L354 38L398 56L444 48L488 76L534 72L580 104L632 132L640 240H0V102Z"
          fill="#a4baf0"
        />
      </svg>

      {/* Pale dove-white torn paper crest (center-right) */}
      <svg
        viewBox="0 0 540 290"
        fill="none"
        className="absolute right-[10%] bottom-[82px] w-[42%] max-w-[500px] drop-shadow-[0_16px_26px_rgba(32,70,104,0.1)]"
      >
        <path
          d="M8 224L38 176L66 138L94 98L128 70L166 52L204 28L244 20L282 32L322 50L358 76L396 106L432 146L470 190L518 228L540 290H0Z"
          fill="#fcfdff"
        />
        <path
          d="M52 246L82 184L114 142L148 108L188 86L230 78L272 88L310 106L344 138L378 174L412 224L432 290H34Z"
          fill="#d9dee7"
          fillOpacity="0.92"
        />
      </svg>

      {/* Crisp charcoal torn paper accent strip (right edge) */}
      <svg
        viewBox="0 0 360 150"
        fill="none"
        className="absolute right-[-24px] bottom-[112px] w-[30%] max-w-[360px] drop-shadow-[0_10px_22px_rgba(11,15,20,0.16)] sm:bottom-[140px]"
      >
        <path
          d="M0 90L24 64L48 56L72 34L102 30L132 18L164 26L196 16L228 24L262 18L296 30L328 22L360 40V150H0V90Z"
          fill="#15171b"
        />
      </svg>

      {/* Tilted yellow ruled legal-pad torn sheet (lower right corner) */}
      <div
        className="legal-pad-lines absolute -right-12 -bottom-10 h-[230px] w-[34%] max-w-[410px] -rotate-[7deg] rounded-tl-[8px] border-t-4 border-white/85 shadow-[0_18px_40px_rgba(62,56,22,0.16)]"
        style={{
          clipPath:
            "polygon(0% 18%, 7% 12%, 15% 15%, 24% 8%, 35% 11%, 47% 5%, 59% 9%, 72% 4%, 85% 7%, 100% 2%, 100% 100%, 0% 100%)",
        }}
      >
        <div className="ml-9 h-full w-full border-l border-[#e18f8f]/45" />
      </div>

      {/* Bottom crisp soft mist seam transitioning into the next sky band */}
      <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#a7d7f2]/55 to-transparent" />
    </div>
  );
}

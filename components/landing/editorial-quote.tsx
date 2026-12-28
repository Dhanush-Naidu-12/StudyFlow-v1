import {
  CalendarDays,
  CheckCircle2,
  FileUp,
  PencilLine,
  Sparkles,
} from "lucide-react";

const PILL_ITEMS = [
  { label: "Upload", href: "#workspace", icon: FileUp },
  { label: "Pace", href: "#pace", icon: CalendarDays },
  { label: "Prove", href: "#prove", icon: CheckCircle2 },
  { label: "Momentum", href: "#momentum", icon: Sparkles },
  { label: "Role Ready", href: "#role-ready", icon: PencilLine },
];

/**
 * Secondary headline inside a calm warm-white pill-shaped band with crisp
 * outlined icons beneath, modeled after the uploaded reference image.
 */
export function EditorialQuote() {
  return (
    <section
      aria-label="StudyFlow overview"
      className="relative mx-auto w-full max-w-[1040px] px-4 py-14 sm:px-6 sm:py-20"
    >
      <div className="rounded-[44px] border border-white/85 bg-[#fcfaf7]/95 px-6 py-12 text-center shadow-[0_24px_60px_rgba(32,92,136,0.12),inset_0_1px_0_rgba(255,255,255,0.95)] backdrop-blur-md sm:rounded-full sm:px-14 sm:py-14">
        <blockquote className="mx-auto max-w-2xl font-serif text-[clamp(1.9rem,3.6vw,3rem)] leading-[1.18] font-normal tracking-[-0.025em] text-[#0b0f14] text-balance">
          StudyFlow isn’t just for one goal,
          <br />
          it’s for <em className="italic text-[#1c5ca1]">your</em> flow.
        </blockquote>

        <div className="mx-auto mt-9 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-6 sm:grid-cols-5 sm:gap-x-4">
          {PILL_ITEMS.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                className="group flex flex-col items-center gap-2.5 text-[#0b0f14] transition-transform hover:-translate-y-0.5 last:col-span-2 sm:last:col-span-1"
              >
                <Icon
                  strokeWidth={1.65}
                  className="size-8 text-[#101822] transition-colors group-hover:text-[#1c5ca1]"
                />
                <span className="text-[13px] font-semibold tracking-[-0.01em] text-[#101822]">
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}

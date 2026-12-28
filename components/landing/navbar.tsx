"use client";

import * as React from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { STUDYFLOW_NAV } from "./data";
import { StudyFlowWordmark } from "./studyflow-logo";

interface NavbarProps {
  onOpenAccess: (mode: "login" | "signup", contextLabel?: string) => void;
}

export function Navbar({ onOpenAccess }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = React.useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-40 mx-auto w-full max-w-[980px] px-4 sm:top-5 sm:px-6">
      <div className="frosted-pill flex h-[54px] items-center justify-between gap-3 rounded-full px-3 pl-5 sm:h-[58px] sm:pl-6">
        <a
          href="#top"
          className="shrink-0 transition-opacity hover:opacity-80"
          aria-label="StudyFlow home"
        >
          <StudyFlowWordmark tone="dark" height={20} />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 md:flex"
        >
          {STUDYFLOW_NAV.map((item) => (
            <a
              key={item.id}
              href={item.href}
              className="text-[13.5px] font-medium text-[#1b2a38] transition-colors hover:text-[#0b0f14]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-2 md:flex">
          <Button
            type="button"
            variant="ghost"
            onClick={() => onOpenAccess("login")}
            className="h-9 rounded-full px-3.5 text-[13.5px] font-medium text-[#1b2a38] hover:bg-white/60 hover:text-[#0b0f14]"
          >
            Log in
          </Button>
          <Button
            type="button"
            onClick={() => onOpenAccess("signup")}
            className="h-9 rounded-full bg-[#0a0b0d] px-4.5 text-[13.5px] font-semibold text-white shadow-[0_4px_12px_rgba(10,11,13,0.18)] hover:bg-[#1e232a]"
          >
            Try StudyFlow Free
          </Button>
        </div>

        {/* Mobile menu trigger */}
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger
            render={
              <Button
                type="button"
                variant="ghost"
                size="icon-sm"
                className="rounded-full text-[#0b0f14] hover:bg-white/60 md:hidden"
                aria-label="Open menu"
              />
            }
          >
            <Menu className="size-4.5" />
          </SheetTrigger>
          <SheetContent
            side="top"
            className="frosted-sky-card rounded-b-[28px] border-x-0 border-t-0 p-6 text-[#0b0f14]"
          >
            <SheetHeader className="p-0 text-left">
              <SheetTitle>
                <StudyFlowWordmark tone="dark" height={18} />
              </SheetTitle>
            </SheetHeader>
            <nav
              aria-label="Mobile navigation"
              className="mt-4 flex flex-col gap-1"
            >
              {STUDYFLOW_NAV.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="rounded-xl px-3 py-2.5 text-[15px] font-medium text-[#162534] transition-colors hover:bg-white/65"
                >
                  {item.label}
                </a>
              ))}
            </nav>
            <div className="mt-4 flex flex-col gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAccess("login");
                }}
                className="h-10 rounded-full border-white/80 bg-white/65 text-[#0b0f14] hover:bg-white"
              >
                Log in
              </Button>
              <Button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAccess("signup");
                }}
                className="h-10 rounded-full bg-[#0a0b0d] text-white hover:bg-[#1e232a]"
              >
                Try StudyFlow Free
              </Button>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}

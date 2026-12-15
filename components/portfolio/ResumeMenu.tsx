"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronDown, Download, Eye } from "lucide-react";
import { cn } from "@/lib/utils";

/** Resume files served from /public. `Resume.pdf` is the Indonesian CV. */
export const RESUME_VARIANTS = [
  {
    id: "id",
    href: "/Resume.pdf",
    label: "Bahasa Indonesia",
    note: "CV resmi",
    download: "CV - Sultan Abdul Fatah.pdf",
  },
  {
    id: "en",
    href: "/Resume-EN.pdf",
    label: "English",
    note: "Official CV",
    download: "CV - Sultan Abdul Fatah (English).pdf",
  },
] as const;

type ResumeMenuVariant = "primary" | "ghost" | "rail" | "row";

interface ResumeMenuProps {
  variant?: ResumeMenuVariant;
  /** Where the panel opens relative to the trigger ("auto" flips near the viewport edge). */
  side?: "below" | "above" | "right" | "auto";
  className?: string;
  /** Hide the text label and show the icon only (collapsed sidebar rail). */
  iconOnly?: boolean;
  /** Panel edge alignment: "end" anchors to the trigger's right edge. */
  align?: "start" | "end";
}

export default function ResumeMenu({
  variant = "primary",
  side = "auto",
  className,
  iconOnly = false,
  align = "end",
}: ResumeMenuProps) {
  const [open, setOpen] = useState(false);
  // Panels flip upward when the trigger sits too close to the bottom edge, so the
  // menu never gets cut off by the viewport.
  const [autoSide, setAutoSide] = useState<"below" | "above">("below");
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const handleToggle = () => {
    if (!open) {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (rect) setAutoSide(window.innerHeight - rect.bottom < 170 ? "above" : "below");
    }
    setOpen(!open);
  };

  const resolvedSide = side === "right" ? "right" : side === "auto" ? autoSide : side;

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (!wrapperRef.current?.contains(event.target as Node)) setOpen(false);
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const triggerClass = cn(
    "inline-flex items-center gap-1.5 text-xs font-mono transition-colors",
    variant === "primary" &&
      "px-3.5 py-2 rounded-[8px] bg-black dark:bg-white text-white dark:text-black hover:opacity-90",
    variant === "ghost" &&
      "px-3 py-2 rounded-[8px] bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]",
    variant === "rail" &&
      "p-1.5 rounded-[8px] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))]",
    variant === "row" &&
      "w-full justify-between px-3 py-2 rounded-[10px] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))]",
    className
  );

  const panelClass = cn(
    "absolute z-50 w-64 p-1 rounded-[10px] bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))]",
    resolvedSide === "right" && "left-full top-1/2 -translate-y-1/2 ml-2",
    resolvedSide === "above" && "bottom-full mb-1",
    resolvedSide === "below" && "top-full mt-1",
    resolvedSide !== "right" && (align === "end" ? "right-0" : "left-0")
  );

  return (
    <div ref={wrapperRef} className="relative">
      <button
        ref={triggerRef}
        type="button"
        onClick={handleToggle}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={iconOnly ? "Download Resume" : undefined}
        title={iconOnly ? "Resume (PDF)" : undefined}
        className={cn(triggerClass, "cursor-pointer")}
      >
        <Download size={variant === "rail" ? 15 : 14} className="shrink-0" />
        {!iconOnly && (
          <>
            <span>Resume</span>
            <ChevronDown
              size={13}
              className={cn("shrink-0 transition-transform duration-150", open && "rotate-180")}
            />
          </>
        )}
        {variant === "row" && (
          <span className="text-[10px] text-[var(--color-text-muted,#8c8c95)]">PDF</span>
        )}
      </button>

      {open && (
        <div className={panelClass} role="menu" aria-label="Pilih versi CV">
          <p className="px-2 pt-1.5 pb-1 text-[10px] font-mono uppercase tracking-wider text-[var(--color-text-muted,#8c8c95)]">
            Pilih versi
          </p>
          {RESUME_VARIANTS.map((variantOption) => (
            <div
              key={variantOption.id}
              className="group flex items-center gap-0.5 rounded-[8px] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))]"
            >
              <a
                href={variantOption.href}
                download={variantOption.download}
                role="menuitem"
                onClick={() => setOpen(false)}
                className="flex-1 flex items-center gap-2 px-2 py-2 rounded-[8px] text-xs text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]"
              >
                <span className="font-medium">{variantOption.label}</span>
                <span className="ml-auto text-[10px] font-mono text-[var(--color-text-muted,#8c8c95)]">
                  {variantOption.note}
                </span>
              </a>
              <a
                href={variantOption.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Pratinjau CV ${variantOption.label}`}
                title="Pratinjau"
                className="p-1.5 mr-0.5 rounded-[8px] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.06))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.08))]"
              >
                <Eye size={13} />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

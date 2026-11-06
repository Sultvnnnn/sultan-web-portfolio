"use client";

import { promptSuggestions } from "@/lib/data/portfolio";

interface PromptChipsProps {
  onSelectPrompt: (prompt: string) => void;
  disabled?: boolean;
}

export default function PromptChips({
  onSelectPrompt,
  disabled = false,
}: PromptChipsProps) {
  // Ambil maksimal 4 saran pertanyaan
  const chips = promptSuggestions.slice(0, 4);

  return (
    <div className="flex flex-wrap justify-center gap-2 w-full">
      {chips.map((chip, index) => (
        <button
          key={index}
          type="button"
          disabled={disabled}
          onClick={() => onSelectPrompt(chip)}
          className="font-mono text-[13px] px-[12px] py-[6px] rounded-full border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] transition-colors disabled:opacity-40 cursor-pointer text-center"
        >
          {chip}
        </button>
      ))}
    </div>
  );
}

"use client";

import { useState, useRef } from "react";
import { ArrowUp, Square } from "lucide-react";

interface ChatInputProps {
  onSendMessage: (message: string) => void;
  isLoading: boolean;
  initialValue?: string;
  onActiveChange?: (isActive: boolean) => void;
  onStop?: () => void;
}

export default function ChatInput({
  onSendMessage,
  isLoading,
  initialValue = "",
  onActiveChange,
  onStop,
}: ChatInputProps) {
  const [input, setInput] = useState(initialValue);
  const [isFocused, setIsFocused] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const notifyActive = (focused: boolean, text: string) => {
    onActiveChange?.(focused || text.trim().length > 0);
  };

  const handleFocus = () => {
    setIsFocused(true);
    notifyActive(true, input);
  };

  const handleBlur = () => {
    setIsFocused(false);
    notifyActive(false, input);
  };

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setInput(val);
    notifyActive(isFocused, val);
    const textarea = e.target;
    textarea.style.height = "auto";
    textarea.style.height = `${Math.min(textarea.scrollHeight, 200)}px`;
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  const handleSubmit = () => {
    if (isLoading && onStop) {
      onStop();
      return;
    }
    const trimmed = input.trim();
    if (!trimmed || isLoading) return;
    onSendMessage(trimmed);
    setInput("");
    notifyActive(isFocused, "");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
  };

  const isDisabled = !isLoading && !input.trim();

  return (
    <div
      onClick={() => textareaRef.current?.focus()}
      className="w-full max-w-[768px] mx-auto rounded-[12px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] p-[12px_16px] flex items-end gap-3 transition-colors focus-within:border-[var(--color-text-primary,#0d0d0d)]/30 dark:focus-within:border-[var(--color-text-primary,#f4f4f5)]/30 cursor-text"
    >
      <textarea
        ref={textareaRef}
        rows={1}
        value={input}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onChange={handleInput}
        onKeyDown={handleKeyDown}
        placeholder="Ask Jo about system architecture, recent builds, or work philosophy..."
        disabled={isLoading}
        className="flex-1 bg-transparent border-none outline-none resize-none p-0 text-sm md:text-[15px] leading-relaxed text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] placeholder:text-[var(--color-text-muted,#8c8c95)] min-h-[24px] max-h-[200px]"
      />

      <button
        type="button"
        onClick={handleSubmit}
        disabled={isDisabled}
        aria-label={isLoading ? "Hentikan respons" : "Kirim pesan"}
        className="flex items-center justify-center w-7 h-7 rounded-[8px] bg-[var(--color-text-primary,#0d0d0d)] text-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-text-primary,#f4f4f5)] dark:text-[var(--color-canvas,#09090b)] hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity cursor-pointer shrink-0"
      >
        {isLoading ? (
          <Square size={13} className="fill-current" />
        ) : (
          <ArrowUp size={16} strokeWidth={2.5} />
        )}
      </button>
    </div>
  );
}

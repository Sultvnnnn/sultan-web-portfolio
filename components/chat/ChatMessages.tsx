"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { UIMessage } from "ai";
import AsciiThinking from "@/components/chat/AsciiThinking";

const TICK_MS = 16;

function drainCount(backlog: number): number {
  if (backlog > 80) return 12;
  if (backlog > 24) return 6;
  if (backlog > 5) return 3;
  return 1;
}

export function getMessageText(message: {
  content?: string;
  parts?: Array<{ type: string; text?: string }>;
}): string {
  if (typeof message.content === "string" && message.content.length > 0) {
    return message.content;
  }
  if (Array.isArray(message.parts)) {
    return message.parts
      .filter((p) => p.type === "text" && typeof p.text === "string")
      .map((p) => p.text)
      .join("");
  }
  return "";
}

function extractMarkdownLinks(text: string): Array<{ label: string; href: string }> {
  const matches = text.matchAll(/\[(.*?)\]\((.*?)\)/g);
  const seen = new Set<string>();
  const links: Array<{ label: string; href: string }> = [];

  for (const match of matches) {
    const [, label, href] = match;
    if (!seen.has(href)) {
      seen.add(href);
      links.push({ label, href });
    }
  }
  return links;
}

function parseFormattedText(text: string): React.ReactNode[] {
  const regex = /(\[.*?\]\(.*?\)|\*\*.*?\*\*)/g;
  const parts = text.split(regex);

  return parts.map((part, i) => {
    if (part.startsWith("[") && part.includes("](")) {
      const match = part.match(/\[(.*?)\]\((.*?)\)/);
      if (match) {
        const [, label, href] = match;
        const isExternal = href.startsWith("http");
        return (
          <Link
            key={i}
            href={href}
            target={isExternal ? "_blank" : undefined}
            rel={isExternal ? "noopener noreferrer" : undefined}
            className="underline underline-offset-2 decoration-[var(--color-border-hairline,rgba(0,0,0,0.2))] hover:decoration-current transition-colors font-medium text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]"
          >
            {label}
          </Link>
        );
      }
    }
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong
          key={i}
          className="font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]"
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

interface ChatMessagesProps {
  messages: UIMessage[];
  isLoading: boolean;
  status?: string;
  error?: Error;
}

function usePacedText(text: string, active: boolean): string {
  const [shown, setShown] = useState(active ? "" : text);
  const shownRef = useRef(shown);
  const targetRef = useRef(text);

  useEffect(() => {
    shownRef.current = shown;
  }, [shown]);

  useEffect(() => {
    targetRef.current = text;
    if (!active) {
      setShown(text);
      return;
    }
    if (text.length < shownRef.current.length) {
      shownRef.current = "";
      setShown("");
    }
  }, [text, active]);

  useEffect(() => {
    if (!active) return;
    let frame = 0;
    let last = 0;

    const tick = (now: number) => {
      const target = targetRef.current;
      const current = shownRef.current;
      const backlog = target.length - current.length;
      if (backlog > 0 && now - last >= TICK_MS) {
        const next = target.slice(0, current.length + drainCount(backlog));
        shownRef.current = next;
        setShown(next);
        last = now;
      }
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active]);

  return active ? shown : text;
}

export default function ChatMessages({
  messages,
  isLoading,
  status,
  error,
}: ChatMessagesProps) {
  const bottomRef = useRef<HTMLDivElement>(null);
  const last = messages[messages.length - 1];
  const streaming = status === "streaming" && last?.role === "assistant";
  const fullText = streaming && last ? getMessageText(last) : "";
  const pacedText = usePacedText(fullText, streaming);
  const isStreaming = streaming && pacedText.length < fullText.length;

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ block: "end", behavior: "auto" });
  }, [pacedText, messages.length, isLoading]);

  return (
    <div className="space-y-6 max-w-[768px] mx-auto w-full py-4">
      {messages.map((message, index) => {
        const isUser = message.role === "user";
        const isLastAssistant = !isUser && index === messages.length - 1;
        const text =
          isLastAssistant && streaming ? pacedText : getMessageText(message);
        const links = !isUser ? extractMarkdownLinks(text) : [];

        if (!isUser && !text.trim() && isLoading) {
          return (
            <div key={message.id || index} className="flex justify-start">
              <AsciiThinking />
            </div>
          );
        }

        return (
          <div
            key={message.id || index}
            className={`flex ${isUser ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`text-sm md:text-[15px] leading-relaxed ${
                isUser
                  ? "max-w-[85%] rounded-[10px] px-4 py-2.5 bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]"
                  : "w-full bg-transparent text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]"
              }`}
            >
              <div className="whitespace-pre-line space-y-2">
                {parseFormattedText(text)}
                {isLastAssistant && isStreaming && (
                  <span
                    aria-hidden="true"
                    className="inline-block w-1.5 h-3.5 ml-1 bg-[var(--color-text-primary,#0d0d0d)] dark:bg-[var(--color-text-primary,#f4f4f5)] animate-pulse align-middle"
                  />
                )}
              </div>

              {/* Deep Link Badges */}
              {links.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-3 pt-2.5 border-t border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))]">
                  {links.map((link, idx) => (
                    <Link
                      key={idx}
                      href={link.href}
                      className="inline-flex items-center gap-1.5 font-mono text-[12px] px-2.5 py-1 rounded-[6px] bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] transition-colors"
                    >
                      <span>{link.label}</span>
                      <ArrowRight size={10} />
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>
        );
      })}

      {/* Loading state before first assistant chunk */}
      {isLoading && messages[messages.length - 1]?.role === "user" && (
        <div className="flex justify-start">
          <AsciiThinking />
        </div>
      )}

      {/* Error Banner */}
      {error && (
        <div className="p-3 rounded-[10px] border border-red-500/20 bg-red-500/5 text-xs font-mono text-red-600 dark:text-red-400">
          Gagal menerima respons: {error.message || "Silakan coba beberapa saat lagi."}
        </div>
      )}
      <div ref={bottomRef} />
    </div>
  );
}

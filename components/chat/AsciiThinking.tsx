"use client";

import { useEffect, useState } from "react";

export default function AsciiThinking() {
  const [dots, setDots] = useState(1);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const timer = window.setInterval(() => {
      setDots((count) => (count % 3) + 1);
    }, 400);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div
      role="status"
      aria-label="Jocasta is thinking"
      className="flex items-center gap-2 py-3 font-mono text-sm"
    >
      <span className="tracking-wide text-zinc-500 dark:bg-gradient-to-r dark:from-zinc-500 dark:via-zinc-200 dark:to-zinc-500 dark:bg-[length:200%_100%] dark:bg-clip-text dark:text-transparent dark:animate-shimmer dark:font-[family-name:var(--font-orbitron)]">
        Jocasta is thinking
      </span>
      <span aria-hidden="true" className="inline-block w-4 text-zinc-400 dark:text-zinc-300">
        {".".repeat(dots)}
      </span>
      <span className="animate-pulse text-zinc-400 dark:text-zinc-300">_</span>
    </div>
  );
}

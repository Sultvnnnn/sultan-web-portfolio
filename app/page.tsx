"use client";

import { useState, useEffect, Suspense, useRef } from "react";
import { RotateCcw } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useChat } from "@ai-sdk/react";
import ChatMessages, { getMessageText } from "@/components/chat/ChatMessages";
import ChatInput from "@/components/chat/ChatInput";
import ParticleField from "@/components/ParticleField";
import AsciiBackground from "@/components/chat/AsciiBackground";

interface ChatConciergeContentProps {
  initialQuery?: string;
}

function ChatConciergeContent({ initialQuery = "" }: ChatConciergeContentProps) {
  const {
    messages,
    sendMessage,
    status,
    stop,
    error,
    setMessages,
  } = useChat({ throttle: 50 });

  const [isComposerActive, setIsComposerActive] = useState(false);
  const initialSentRef = useRef(false);

  const isLoading = status === "submitted" || status === "streaming";

  useEffect(() => {
    if (initialQuery && !initialSentRef.current && messages.length === 0) {
      initialSentRef.current = true;
      sendMessage({ text: initialQuery });
    }
  }, [initialQuery, sendMessage, messages.length]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;
    sendMessage({ text: text.trim() });
  };

  const handleResetChat = () => {
    stop();
    setMessages([]);
  };

  const lastMessage = messages[messages.length - 1];
  const thinking =
    isLoading && (lastMessage?.role !== "assistant" || !getMessageText(lastMessage).trim());

  // State 1: Empty state (before first message)
  if (messages.length === 0) {
    return (
      <div className="relative flex-1 flex flex-col justify-between h-full min-h-full w-full overflow-hidden">
        {/* Interactive Antigravity Particle Field Underlay */}
        <ParticleField isFormed={isComposerActive} />
        <AsciiBackground active={thinking} />

        <div className="relative z-10 flex-1 flex flex-col justify-between h-full min-h-full px-4 pt-4 pb-3 md:py-6 w-full">
          {/* Mobile: greeting centered above bottom composer; desktop: greeting + composer centered together */}
          <div className="w-full max-w-[768px] mx-auto flex-1 flex flex-col md:my-auto md:flex-none">
            <div className="flex-1 flex items-center justify-center md:block md:flex-none">
              {/* Greeting: short single line on mobile, full line on desktop */}
              <h1 className="text-[24px] font-semibold font-sans tracking-normal text-zinc-900 dark:font-[family-name:var(--font-orbitron)] dark:tracking-wide dark:text-zinc-100 text-center mb-0 md:mb-4">
                <span className="md:hidden">Hi, I&apos;m Jocasta.</span>
                <span className="hidden md:inline">
                  Hi, I&apos;m Jocasta. Feel free to ask anything about Sultan.
                </span>
              </h1>
            </div>

            {/* Composer: bottom-docked on mobile (Gemini-style), centered below greeting on desktop */}
            <ChatInput
              onSendMessage={handleSendMessage}
              isLoading={isLoading}
              onActiveChange={setIsComposerActive}
              onStop={stop}
            />
          </div>

          {/* Footer disclaimer */}
          <footer className="w-full text-center pt-2 pb-1 md:py-2">
            <p className="font-mono text-[11px] md:text-[13px] text-[var(--color-text-muted,#8c8c95)]">
              <span className="md:hidden">
                Grounded in Sultan&apos;s verified portfolio.
              </span>
              <span className="hidden md:inline">
                Jocasta is an AI representative grounded strictly in Sultan&apos;s verified portfolio and experience.
              </span>
            </p>
          </footer>
        </div>
      </div>
    );
  }

  // State 2: Active chat state (after first message)
  return (
    <div className="relative flex-1 flex flex-col justify-between h-full min-h-full w-full overflow-hidden px-4 pt-3 pb-4">
      <AsciiBackground active={thinking} />
      {/* Top Bar Reset */}
      <div className="relative z-10 max-w-[768px] mx-auto w-full flex justify-end items-center pb-2 mb-2 border-b border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))]">
        <button
          type="button"
          onClick={handleResetChat}
          aria-label="Reset chat"
          title="Reset chat"
          className="p-1.5 rounded-md text-zinc-500 hover:text-zinc-900 hover:bg-zinc-200/70 dark:text-zinc-400 dark:hover:text-zinc-100 dark:hover:bg-zinc-800/50 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>

      {/* Message List */}
      <div className="relative z-10 flex-1 overflow-y-auto w-full">
        <ChatMessages
          messages={messages}
          isLoading={isLoading}
          status={status}
          error={error}
        />
      </div>

      {/* Fixed Composer at bottom */}
      <div className="sticky bottom-0 z-10 pt-2 pb-1 bg-[var(--color-canvas,#ffffff)]/90 dark:bg-[var(--color-canvas,#09090b)]/90 backdrop-blur-md w-full">
        <ChatInput
          onSendMessage={handleSendMessage}
          isLoading={isLoading}
          onStop={stop}
        />
        <p className="font-mono text-[11px] text-[var(--color-text-muted,#8c8c95)] text-center mt-2">
          Jocasta is an AI representative grounded strictly in Sultan&apos;s verified portfolio and experience.
        </p>
      </div>
    </div>
  );
}

function ChatWrapper() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  return <ChatConciergeContent key={query} initialQuery={query} />;
}

export default function Home() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-[60vh]">
          <span className="text-xs font-mono text-[var(--color-text-muted,#8c8c95)]">
            Memuat…
          </span>
        </div>
      }
    >
      <ChatWrapper />
    </Suspense>
  );
}

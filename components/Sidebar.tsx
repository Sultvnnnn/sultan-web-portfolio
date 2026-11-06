"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useReducedMotion } from "framer-motion";
import {
  Home,
  User,
  FolderGit2,
  GraduationCap,
  Mail,
  Download,
  PanelLeftClose,
} from "lucide-react";
import ThemeToggle from "@/components/ThemeToggle";
import { cn } from "@/lib/utils";

interface SidebarProps {
  isDesktopOpen: boolean;
  isDrawerOpen: boolean;
  onToggleDesktop: () => void;
  onCloseDrawer: () => void;
}

export const navItems = [
  {
    label: "Home",
    href: "/",
    icon: Home,
  },
  {
    label: "About",
    href: "/about",
    icon: User,
  },
  {
    label: "Projects",
    href: "/projects",
    icon: FolderGit2,
  },
  {
    label: "Experience",
    href: "/experience",
    icon: GraduationCap,
  },
  {
    label: "Contact",
    href: "/contact",
    icon: Mail,
  },
];

function SidebarContent({
  isOpen = true,
  onClose,
  onToggle,
}: {
  isOpen?: boolean;
  onClose?: () => void;
  onToggle?: () => void;
}) {
  const pathname = usePathname();
  const [isBrandHovered, setIsBrandHovered] = useState(false);

  return (
    <div className="flex flex-col h-full justify-between w-full select-none">
      {/* 1. Brand row: wordmark "Sultan" with hover expansion to "Sultan A. Fatah" */}
      <div>
        <div className="flex items-center justify-between px-3 py-2 mb-2">
          <Link
            href="/"
            onClick={onClose}
            onMouseEnter={() => setIsBrandHovered(true)}
            onMouseLeave={() => setIsBrandHovered(false)}
            onFocus={() => setIsBrandHovered(true)}
            onBlur={() => setIsBrandHovered(false)}
            className="flex items-center text-[16px] font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] tracking-tight cursor-pointer select-none overflow-hidden"
            aria-label="Sultan A. Fatah - Beranda"
          >
            <span
              className={cn(
                "inline-flex items-center whitespace-nowrap transition-all duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none",
                isOpen
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-1 pointer-events-none"
              )}
            >
              <span>Sultan</span>
              <span
                className={cn(
                  "inline-block whitespace-nowrap overflow-hidden transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
                  isBrandHovered
                    ? "max-w-[120px] opacity-100 translate-x-0"
                    : "max-w-0 opacity-0 -translate-x-1"
                )}
              >
                <span className="font-semibold text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]">
                  &nbsp;A. Fatah
                </span>
              </span>
            </span>
          </Link>

          {/* Native toggle button with aria-expanded & aria-controls */}
          <button
            type="button"
            onClick={onToggle || onClose}
            aria-expanded={isOpen}
            aria-controls="desktop-sidebar"
            aria-label="Tutup sidebar"
            title="Tutup sidebar"
            className="p-1.5 -mr-1 rounded-[8px] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] transition-colors cursor-pointer"
          >
            <PanelLeftClose size={18} />
          </button>
        </div>

        {/* 2. Nav list: Home/Chat, About, Projects, Experience, Contact. */}
        <nav className="space-y-1">
          {navItems.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-[10px] text-[15px] transition-colors duration-150",
                  isActive
                    ? "bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] font-medium text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)]"
                    : "text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)]"
                )}
              >
                <Icon size={17} className="shrink-0 opacity-80" />
                <span
                  className={cn(
                    "inline-block whitespace-nowrap transition-all duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none",
                    isOpen
                      ? "opacity-100 translate-x-0"
                      : "opacity-0 -translate-x-1 pointer-events-none"
                  )}
                >
                  {item.label}
                </span>
              </Link>
            );
          })}
        </nav>
      </div>

      {/* 3. Footer sidebar (hairline border on inner container) */}
      <div className="pt-2 border-t border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] space-y-2">
        <a
          href="/Resume.pdf"
          download
          className="flex items-center justify-between w-full px-3 py-2 rounded-[10px] text-xs font-mono text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] transition-colors"
        >
          <span className="flex items-center gap-2">
            <Download size={14} className="shrink-0" />
            <span
              className={cn(
                "inline-block whitespace-nowrap transition-all duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none",
                isOpen
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-1 pointer-events-none"
              )}
            >
              Download Resume
            </span>
          </span>
          <span
            className={cn(
              "text-[10px] text-[var(--color-text-muted,#8c8c95)] whitespace-nowrap transition-all duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none",
              isOpen
                ? "opacity-100 translate-x-0"
                : "opacity-0 -translate-x-1 pointer-events-none"
            )}
          >
            PDF
          </span>
        </a>

        <div
          className={cn(
            "flex items-center justify-between px-1 transition-all duration-150 ease-[cubic-bezier(0.4,0,0.2,1)] motion-reduce:transition-none",
            isOpen
              ? "opacity-100 translate-x-0"
              : "opacity-0 -translate-x-1 pointer-events-none"
          )}
        >
          <div className="flex items-center gap-1">
            <a
              href="https://github.com/Sultvnnnn"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-[8px] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] transition-colors"
              title="GitHub"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.2c3-.3 6-1.5 6-6.5a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 5 3 6.2 6 6.5a4.8 4.8 0 0 0-1 3.2v4"></path>
              </svg>
            </a>

            <a
              href="https://linkedin.com/in/sultan-fatahhh"
              target="_blank"
              rel="noopener noreferrer"
              className="p-1.5 rounded-[8px] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] transition-colors"
              title="LinkedIn"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect width="4" height="12" x="2" y="9"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          </div>

          <ThemeToggle />
        </div>
      </div>
    </div>
  );
}

export default function Sidebar({
  isDesktopOpen,
  isDrawerOpen,
  onToggleDesktop,
  onCloseDrawer,
}: SidebarProps) {
  const shouldReduceMotion = useReducedMotion();
  const [isAnimationCollapsed, setIsAnimationCollapsed] = useState(!isDesktopOpen);

  // Derived: hidden only when closed AND collapse animation has finished
  const isContentHidden = !isDesktopOpen && isAnimationCollapsed;

  return (
    <>
      {/* Desktop Panel: 60 FPS tween wrapper with constant 260px inner */}
      <motion.aside
        id="desktop-sidebar"
        initial={false}
        animate={{
          width: isDesktopOpen ? 260 : 0,
        }}
        transition={{
          width: {
            duration: shouldReduceMotion ? 0 : 0.28,
            ease: [0.4, 0, 0.2, 1],
          },
        }}
        onAnimationStart={() => {
          if (isDesktopOpen) {
            setIsAnimationCollapsed(false);
          }
        }}
        onAnimationComplete={() => {
          if (!isDesktopOpen) {
            setIsAnimationCollapsed(true);
          }
        }}
        style={{
          overflow: "hidden",
          contain: "layout style",
        }}
        className="hidden md:flex h-full shrink-0 flex-col bg-transparent select-none"
        aria-hidden={!isDesktopOpen}
      >
        <div
          inert={isContentHidden ? true : undefined}
          style={{ visibility: isContentHidden ? "hidden" : "visible" }}
          className="w-[260px] min-w-[260px] h-full flex flex-col py-2 px-1"
        >
          <SidebarContent
            isOpen={isDesktopOpen}
            onToggle={onToggleDesktop}
          />
        </div>
      </motion.aside>

      {/* Mobile Drawer (< 768px): slide-over overlay without AnimatePresence on sidebar shell */}
      <div
        className={cn(
          "fixed inset-0 bg-black/50 backdrop-blur-xs z-40 md:hidden transition-opacity duration-200",
          isDrawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={onCloseDrawer}
        aria-hidden={!isDrawerOpen}
      />
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 w-[260px] flex flex-col bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] border-r border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] p-[12px_8px] md:hidden shadow-2xl transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]",
          isDrawerOpen ? "translate-x-0" : "-translate-x-full"
        )}
        aria-hidden={!isDrawerOpen}
        inert={!isDrawerOpen ? true : undefined}
      >
        <SidebarContent isOpen={true} onClose={onCloseDrawer} />
      </aside>
    </>
  );
}

"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { PanelLeftOpen } from "lucide-react";
import Navbar from "@/components/Navbar";
import ResumeMenu from "@/components/portfolio/ResumeMenu";
import Sidebar, { navItems } from "@/components/Sidebar";
import ThemeToggle from "@/components/ThemeToggle";
import ThemeTransitionStyles from "@/components/ThemeTransitionStyles";
import { cn } from "@/lib/utils";

interface AppShellProps {
  children: React.ReactNode;
}

// Memoize children container to ensure ZERO re-renders of heavy canvas/chat components on sidebar toggle
const MainContentArea = React.memo(function MainContentArea({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex-1 min-h-0 w-full overflow-y-auto relative flex flex-col">
      {children}
    </div>
  );
});

export default function AppShell({ children }: AppShellProps) {
  const pathname = usePathname();
  const [isDesktopOpen, setIsDesktopOpen] = useState(true);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Track the real visible viewport (mobile browser bars + virtual keyboard)
  // so the bottom-docked composer is never hidden behind browser chrome.
  useEffect(() => {
    const viewport = window.visualViewport;
    const syncHeight = () => {
      const height = viewport?.height ?? window.innerHeight;
      document.documentElement.style.setProperty("--app-height", `${height}px`);
    };
    syncHeight();
    viewport?.addEventListener("resize", syncHeight);
    window.addEventListener("resize", syncHeight);
    return () => {
      viewport?.removeEventListener("resize", syncHeight);
      window.removeEventListener("resize", syncHeight);
    };
  }, []);

  const toggleDesktop = () => {
    setIsDesktopOpen((prev) => !prev);
  };

  const toggleDrawer = () => {
    setIsDrawerOpen((prev) => !prev);
  };

  const closeDrawer = () => {
    setIsDrawerOpen(false);
  };

  return (
    <>
      <ThemeTransitionStyles />
      <div className="h-full w-full flex flex-col md:flex-row">
        {/* Mobile Slim Top Bar (< 768px only) */}
        <Navbar isSidebarOpen={isDrawerOpen} toggleSidebar={toggleDrawer} />

        {/* Sidebar Component (Desktop static panel + Mobile drawer) */}
        <Sidebar
          isDesktopOpen={isDesktopOpen}
          isDrawerOpen={isDrawerOpen}
          onToggleDesktop={toggleDesktop}
          onCloseDrawer={closeDrawer}
        />

        {/* Panel Main: bg canvas, radius 12px, border hairline, overflow-y auto */}
        <main className="flex-1 min-h-0 overflow-hidden rounded-[12px] bg-[var(--color-canvas,#ffffff)] dark:bg-[var(--color-canvas,#09090b)] border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] relative flex flex-col">
          {/* Collapsed mini icon-rail when sidebar is closed on desktop (GPU CSS transition, zero re-render, zero AnimatePresence) */}
          <div
            className={cn(
              "hidden md:flex flex-col items-center gap-1 absolute top-3 left-3 z-30 p-1.5 rounded-[12px] bg-[var(--color-surface,#f9f9fb)]/95 dark:bg-[var(--color-surface,#141417)]/95 backdrop-blur-md border border-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:border-[var(--color-border-hairline,rgba(255,255,255,0.09))] shadow-xs transition-all duration-200 ease-[cubic-bezier(0.16,1,0.3,1)]",
              isDesktopOpen
                ? "opacity-0 -translate-x-2 pointer-events-none invisible"
                : "opacity-100 translate-x-0 pointer-events-auto visible"
            )}
            aria-hidden={isDesktopOpen}
          >
            {/* 1. Toggle Button to reopen full sidebar */}
            <div className="relative group flex items-center">
              <button
                type="button"
                onClick={toggleDesktop}
                aria-expanded={isDesktopOpen}
                aria-controls="desktop-sidebar"
                className="p-1.5 rounded-[8px] text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))] transition-colors cursor-pointer flex items-center justify-center"
                aria-label="Buka sidebar"
                title="Buka sidebar"
              >
                <PanelLeftOpen size={18} />
              </button>
              <span className="pointer-events-none absolute left-full ml-2.5 top-1/2 -translate-y-1/2 px-2 py-1 rounded-[6px] bg-[var(--color-text-primary,#0d0d0d)] dark:bg-[var(--color-text-primary,#f4f4f5)] text-[var(--color-canvas,#ffffff)] dark:text-[var(--color-canvas,#09090b)] text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-md z-50">
                Buka sidebar
              </span>
            </div>

            {/* Hairline Divider */}
            <div className="w-5 h-[1px] bg-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:bg-[var(--color-border-hairline,rgba(255,255,255,0.09))] my-0.5" />

            {/* 2. Navigation Icons (Home, About, Projects, Experience, Contact) */}
            <nav className="flex flex-col items-center gap-1">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                const Icon = item.icon;
                return (
                  <div key={item.href} className="relative group flex items-center">
                    <Link
                      href={item.href}
                      className={cn(
                        "p-1.5 rounded-[8px] transition-colors duration-150 flex items-center justify-center",
                        isActive
                          ? "bg-[var(--color-hover-veil,rgba(0,0,0,0.06))] dark:bg-[var(--color-hover-veil,rgba(255,255,255,0.08))] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] font-semibold"
                          : "text-[var(--color-text-secondary,#5d5d65)] dark:text-[var(--color-text-secondary,#a1a1aa)] hover:text-[var(--color-text-primary,#0d0d0d)] dark:hover:text-[var(--color-text-primary,#f4f4f5)] hover:bg-[var(--color-hover-veil,rgba(0,0,0,0.04))] dark:hover:bg-[var(--color-hover-veil,rgba(255,255,255,0.05))]"
                      )}
                      aria-label={item.label}
                    >
                      <Icon size={17} className={isActive ? "opacity-100" : "opacity-80"} />
                    </Link>
                    <span className="pointer-events-none absolute left-full ml-2.5 top-1/2 -translate-y-1/2 px-2 py-1 rounded-[6px] bg-[var(--color-text-primary,#0d0d0d)] dark:bg-[var(--color-text-primary,#f4f4f5)] text-[var(--color-canvas,#ffffff)] dark:text-[var(--color-canvas,#09090b)] text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-md z-50">
                      {item.label}
                    </span>
                  </div>
                );
              })}
            </nav>

            {/* Hairline Divider */}
            <div className="w-5 h-[1px] bg-[var(--color-border-hairline,rgba(0,0,0,0.08))] dark:bg-[var(--color-border-hairline,rgba(255,255,255,0.09))] my-0.5" />

            {/* 3. Action icons: Resume download & Theme Toggle */}
            <div className="flex flex-col items-center gap-1">
              <div className="relative group flex items-center">
                <ResumeMenu variant="rail" iconOnly side="right" />
                <span className="pointer-events-none absolute left-full ml-2.5 top-1/2 -translate-y-1/2 px-2 py-1 rounded-[6px] bg-[var(--color-text-primary,#0d0d0d)] dark:bg-[var(--color-text-primary,#f4f4f5)] text-[var(--color-canvas,#ffffff)] dark:text-[var(--color-canvas,#09090b)] text-[11px] font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-150 shadow-md z-50">
                  Resume (PDF)
                </span>
              </div>

              <ThemeToggle />
            </div>
          </div>

          <MainContentArea>{children}</MainContentArea>
        </main>
      </div>
    </>
  );
}

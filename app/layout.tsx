import type { Metadata, Viewport } from "next";
import { Inter, Lora, Geist, Orbitron } from "next/font/google";
import { ThemeProvider } from "@/components/theme-provider";
import { cn } from "@/lib/utils";
import "./globals.css";

const geist = Geist({ subsets: ["latin"], variable: "--font-sans" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const lora = Lora({ subsets: ["latin"], variable: "--font-lora" });
const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sultan Abdul Fatah - Portfolio",
  description:
    "Sultan's personal website. A place where he shares his journey, projects, and insights in the world of technology and data science.",
  keywords: [
    "Sultan Abdul Fatah",
    "Portfolio",
    "Artificial Intelligence",
    "Data Science",
    "Machine Learning",
    "Software Engineer",
    "Next.js Developer",
    "Data Enthusiast",
  ],
  authors: [{ name: "Sultan Abdul Fatah" }],
  creator: "Sultan Abdul Fatah",
};

import AppShell from "@/components/AppShell";

export const viewport: Viewport = {
  // Let Android browsers resize the layout viewport when the keyboard opens.
  interactiveWidget: "resizes-content",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn("font-sans", geist.variable, orbitron.variable)}
      suppressHydrationWarning
    >
      <body
        className={`${inter.variable} ${lora.variable} font-sans antialiased bg-[var(--color-surface,#f9f9fb)] dark:bg-[var(--color-surface,#141417)] text-[var(--color-text-primary,#0d0d0d)] dark:text-[var(--color-text-primary,#f4f4f5)] p-2 h-[var(--app-height,100dvh)] max-h-[var(--app-height,100dvh)] overflow-hidden transition-colors duration-300 ease-in-out`}
      >
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}

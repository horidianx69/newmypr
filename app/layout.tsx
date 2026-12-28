import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Link from "next/link";
import "./globals.css";
import { Suspense } from "react";
import { SiteNav, SiteNavFallback } from "@/components/SiteNav";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MyPR: find your first open-source issue",
    template: "%s · MyPR",
  },
  description: "Beginner-friendly GitHub issues, and a board to track your contributions.",
};


export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`dark ${geistSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-zinc-950 font-sans text-zinc-100">
        <Suspense fallback={<SiteNavFallback />}>
          <SiteNav />
        </Suspense>
        <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-8">{children}</main>
        <footer className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6 text-sm text-zinc-500">
            <p>Data from the GitHub API. Not affiliated with GitHub.</p>
            <nav className="flex gap-6">
              <Link href="/explore" className="hover:text-zinc-200">Explore</Link>
              <Link href="/tracker" className="hover:text-zinc-200">Tracker</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
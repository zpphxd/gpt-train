import "./globals.css";
import type { Metadata } from "next";
import Link from "next/link";
import { getAllGlossaryEntries } from "@/lib/glossary";
import { getAllChapters } from "@/lib/chapters";
import { GlossaryProvider, type GlossaryIndex } from "@/components/GlossaryProvider";
import { CommandPalette } from "@/components/CommandPalette";
import { ProgressBar } from "@/components/ProgressBar";

export const metadata: Metadata = {
  title: "GPT Train — build GPT-2 from scratch",
  description:
    "Interactive, learn-by-doing program for rebuilding GPT-2 the way Karpathy did. Every buzzword is clickable.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const entries = getAllGlossaryEntries();
  const index: GlossaryIndex = Object.fromEntries(
    entries.map((e) => [e.slug, { term: e.term, short: e.short }])
  );
  const paletteItems = entries.map((e) => ({ slug: e.slug, term: e.term, short: e.short }));
  const chapters = getAllChapters();

  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-ink-900 antialiased">
        <GlossaryProvider value={index}>
          <header className="sticky top-0 z-40 border-b border-ink-200 bg-white/90 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
              <Link href="/" className="flex items-baseline gap-2 font-serif text-lg font-semibold">
                <span className="text-accent-500">▮</span>
                <span>GPT Train</span>
              </Link>
              <nav className="hidden items-center gap-5 text-sm text-ink-600 sm:flex">
                <Link href="/chapter/0" className="hover:text-ink-900">Chapters</Link>
                <Link href="/glossary" className="hover:text-ink-900">Glossary</Link>
                <Link href="/papers" className="hover:text-ink-900">Papers</Link>
                <Link href="/videos" className="hover:text-ink-900">Videos</Link>
                <Link href="/resources" className="hover:text-ink-900">Resources</Link>
                <Link href="/about" className="hover:text-ink-900">About</Link>
              </nav>
              <div className="flex items-center gap-3">
                <ProgressBar total={chapters.length} />
                <CommandPalette items={paletteItems} />
              </div>
            </div>
          </header>
          <main className="mx-auto max-w-6xl px-4 py-10">{children}</main>
          <footer className="mt-20 border-t border-ink-200 py-8 text-center text-xs text-ink-400">
            <div>Built for freshmen who want to actually understand it. Karpathy did it in a few hours; you'll take a few weeks. That's the point.</div>
          </footer>
        </GlossaryProvider>
      </body>
    </html>
  );
}

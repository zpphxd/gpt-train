import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllChapters } from "@/lib/chapters";
import { MilestoneGate } from "@/components/MilestoneGate";

export function generateStaticParams() {
  return getAllChapters().map((c) => ({ n: String(c.chapter) }));
}

export default async function ChapterPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const chapters = getAllChapters();
  const meta = chapters.find((c) => c.chapter === Number(n));
  if (!meta) notFound();

  let Content: React.ComponentType;
  try {
    const mod = await import(`@/content/chapters/${meta.slug}.mdx`);
    Content = mod.default;
  } catch {
    notFound();
  }

  const idx = chapters.findIndex((c) => c.slug === meta.slug);
  const prev = idx > 0 ? chapters[idx - 1] : null;
  const next = idx < chapters.length - 1 ? chapters[idx + 1] : null;

  return (
    <article>
      <div className="mb-2 font-mono text-xs uppercase tracking-wide text-ink-400">
        Chapter {String(meta.chapter).padStart(2, "0")}
      </div>
      <h1 className="font-serif text-4xl font-bold tracking-tight text-ink-900">{meta.title}</h1>
      {meta.milestone && (
        <p className="mt-3 max-w-prose text-base italic text-ink-600">{meta.milestone}</p>
      )}
      <hr className="my-8 border-ink-200" />
      <div className="prose">
        <Content />
        {meta.milestone && <MilestoneGate chapterSlug={meta.slug} milestone={meta.milestone} />}
      </div>
      <nav className="mt-16 flex items-center justify-between border-t border-ink-200 pt-6 text-sm">
        {prev ? (
          <Link href={`/chapter/${prev.chapter}`} className="text-ink-600 hover:text-ink-900">
            ← {String(prev.chapter).padStart(2, "0")} · {prev.title}
          </Link>
        ) : (
          <span />
        )}
        {next ? (
          <Link href={`/chapter/${next.chapter}`} className="text-ink-600 hover:text-ink-900">
            {String(next.chapter).padStart(2, "0")} · {next.title} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}

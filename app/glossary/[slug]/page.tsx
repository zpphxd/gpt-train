import { notFound } from "next/navigation";
import Link from "next/link";
import { getAllGlossarySlugs, getGlossaryEntry } from "@/lib/glossary";
import { RelatedTerms } from "@/components/RelatedTerms";

export function generateStaticParams() {
  return getAllGlossarySlugs().map((slug) => ({ slug }));
}

export default async function GlossaryEntry({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const entry = getGlossaryEntry(slug);
  if (!entry) notFound();

  let Content: React.ComponentType | null = null;
  try {
    const mod = await import(`@/content/glossary/${slug}.mdx`);
    Content = mod.default;
  } catch {
    Content = null;
  }

  return (
    <article>
      <Link href="/glossary" className="text-sm text-ink-400 hover:text-ink-600">
        ← Glossary
      </Link>
      <h1 className="mt-2 font-serif text-3xl font-bold text-ink-900">{entry.term}</h1>
      {entry.short && <p className="mt-3 max-w-prose text-lg italic text-ink-600">{entry.short}</p>}
      {entry.chapter != null && (
        <div className="mt-2 text-sm text-ink-400">
          First introduced in{" "}
          <Link href={`/chapter/${entry.chapter}`} className="text-accent-600 hover:underline">
            Chapter {String(entry.chapter).padStart(2, "0")}
          </Link>
        </div>
      )}
      <hr className="my-8 border-ink-200" />
      <div className="prose">
        {Content ? <Content /> : <p className="italic text-ink-400">Deep dive coming soon.</p>}
      </div>
      <RelatedTerms slugs={entry.related ?? []} />
    </article>
  );
}

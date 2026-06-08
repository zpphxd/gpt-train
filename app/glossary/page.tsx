import Link from "next/link";
import { getAllGlossaryEntries } from "@/lib/glossary";

export default function GlossaryIndex() {
  const entries = getAllGlossaryEntries();
  const grouped: Record<string, typeof entries> = {};
  for (const e of entries) {
    const key = e.term[0]?.toUpperCase() ?? "?";
    (grouped[key] ||= []).push(e);
  }
  const letters = Object.keys(grouped).sort();
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-ink-900">Glossary</h1>
      <p className="mt-2 max-w-prose text-ink-600">
        Every clickable buzzword on this site has an entry here. Hit <kbd className="rounded bg-ink-100 px-1 font-mono text-xs">⌘K</kbd> to search.
      </p>
      <div className="mt-8 space-y-8">
        {letters.map((L) => (
          <section key={L}>
            <h2 className="font-mono text-sm uppercase tracking-wide text-ink-400">{L}</h2>
            <ul className="mt-2 divide-y divide-ink-200 rounded-lg border border-ink-200 bg-white">
              {grouped[L].map((e) => (
                <li key={e.slug}>
                  <Link
                    href={`/glossary/${e.slug}`}
                    className="flex items-baseline justify-between gap-4 px-4 py-3 hover:bg-ink-50"
                  >
                    <span>
                      <span className="font-medium text-ink-900">{e.term}</span>
                      <span className="ml-3 text-sm text-ink-600">{e.short}</span>
                    </span>
                    {e.chapter != null && (
                      <span className="font-mono text-xs text-ink-400">ch {String(e.chapter).padStart(2, "0")}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}

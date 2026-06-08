import Link from "next/link";

export function RelatedTerms({ slugs }: { slugs: string[] }) {
  if (!slugs?.length) return null;
  return (
    <div className="mt-8 rounded-lg border border-ink-200 bg-ink-50 p-4 not-prose">
      <div className="text-xs font-mono uppercase tracking-wide text-ink-400">See also</div>
      <ul className="mt-2 flex flex-wrap gap-2">
        {slugs.map((s) => (
          <li key={s}>
            <Link
              href={`/glossary/${s}`}
              className="rounded-md border border-ink-200 bg-white px-2 py-1 text-sm text-ink-800 transition-colors hover:border-accent-400 hover:text-accent-600"
            >
              {s.replace(/-/g, " ")}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

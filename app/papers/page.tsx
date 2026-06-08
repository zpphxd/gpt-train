import papers from "@/content/papers.json";

type Paper = {
  id: string;
  title: string;
  authors: string;
  year: number;
  url: string;
  why: string;
  chapter?: number;
};

export default function PapersPage() {
  const all = (papers as Paper[]).slice().sort((a, b) => (a.chapter ?? 99) - (b.chapter ?? 99));
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-ink-900">Reading list</h1>
      <p className="mt-2 max-w-prose text-ink-600">
        The papers behind every concept in this course, in the order you'll meet them.
      </p>
      <ul className="mt-8 space-y-4">
        {all.map((p) => (
          <li key={p.id}>
            <a
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg border border-ink-200 bg-white p-4 transition-colors hover:border-accent-400"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-base font-semibold text-ink-900">{p.title}</h2>
                <span className="font-mono text-xs text-ink-400">
                  {p.chapter != null ? `ch ${String(p.chapter).padStart(2, "0")} · ` : ""}{p.year}
                </span>
              </div>
              <div className="mt-1 text-sm text-ink-600">{p.authors}</div>
              <div className="mt-2 text-sm italic text-ink-800">{p.why}</div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

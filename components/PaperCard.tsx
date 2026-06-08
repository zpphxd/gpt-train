import papers from "@/content/papers.json";

type Paper = {
  id: string;
  title: string;
  authors: string;
  year: number;
  url: string;
  why: string;
};

const index: Record<string, Paper> = Object.fromEntries(
  (papers as Paper[]).map((p) => [p.id, p])
);

export function PaperCard({ id }: { id: string }) {
  const paper = index[id];
  if (!paper) {
    return (
      <div className="my-6 rounded-lg border border-warn-400 bg-warn-400/10 p-4 text-sm not-prose">
        Unknown paper id: <code>{id}</code>. Add it to <code>content/papers.json</code>.
      </div>
    );
  }
  return (
    <a
      href={paper.url}
      target="_blank"
      rel="noopener noreferrer"
      className="my-6 block rounded-lg border border-ink-200 bg-ink-50 p-4 transition-colors hover:border-accent-400 hover:bg-white not-prose"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h3 className="text-base font-semibold text-ink-900">{paper.title}</h3>
        <span className="font-mono text-xs text-ink-400">{paper.year}</span>
      </div>
      <div className="mt-1 text-sm text-ink-600">{paper.authors}</div>
      <div className="mt-2 text-sm italic text-ink-800">{paper.why}</div>
      <div className="mt-2 font-mono text-xs text-accent-600">{paper.url}</div>
    </a>
  );
}

import videos from "@/content/videos.json";

type Vid = { id: string; title: string; runtime: string; chapters: number[]; url: string; what: string };

export default function VideosPage() {
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-ink-900">Karpathy lineage</h1>
      <p className="mt-2 max-w-prose text-ink-600">
        These three videos are the source material the whole course is built around. Watching them
        end-to-end is the alternate path; this site adds the clickable glossary and chapter pacing.
      </p>
      <ul className="mt-8 space-y-4">
        {(videos as Vid[]).map((v) => (
          <li key={v.id}>
            <a
              href={v.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block rounded-lg border border-ink-200 bg-white p-4 transition-colors hover:border-accent-400"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h2 className="text-base font-semibold text-ink-900">{v.title}</h2>
                <span className="font-mono text-xs text-ink-400">{v.runtime}</span>
              </div>
              <div className="mt-1 text-sm text-ink-600">{v.what}</div>
              <div className="mt-2 text-xs text-ink-400">
                Maps to chapters {v.chapters.map((c) => String(c).padStart(2, "0")).join(", ")}
              </div>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

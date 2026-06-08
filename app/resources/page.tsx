import resources from "@/content/resources.json";

type Resource = { name: string; url: string; kind: string; what: string; license: string };

const KIND_LABEL: Record<string, string> = {
  code: "Code",
  viz: "Visualization",
  curriculum: "Curriculum",
  glossary: "Glossary",
  research: "Research",
  demo: "Live demo",
};

export default function ResourcesPage() {
  const groups: Record<string, Resource[]> = {};
  for (const r of resources as Resource[]) (groups[r.kind] ||= []).push(r);
  const order = ["code", "curriculum", "viz", "glossary", "demo", "research"];
  return (
    <div>
      <h1 className="font-serif text-3xl font-bold text-ink-900">Resources we stand on</h1>
      <p className="mt-2 max-w-prose text-ink-600">
        Almost nothing on this site is original work — it&apos;s a curated path through other people&apos;s
        excellent work, with a clickable glossary stitched on top. If you only have time for one of
        these, watch Karpathy. If you have time for two, also read the Illustrated Transformer.
      </p>
      <div className="mt-10 space-y-10">
        {order
          .filter((k) => groups[k]?.length)
          .map((k) => (
            <section key={k}>
              <h2 className="font-mono text-sm uppercase tracking-wide text-ink-400">
                {KIND_LABEL[k] ?? k}
              </h2>
              <ul className="mt-3 grid gap-3 sm:grid-cols-2">
                {groups[k].map((r) => (
                  <li key={r.url}>
                    <a
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="block h-full rounded-lg border border-ink-200 bg-white p-4 transition-colors hover:border-accent-400"
                    >
                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-semibold text-ink-900">{r.name}</h3>
                        <span className="font-mono text-xs text-ink-400">{r.license}</span>
                      </div>
                      <p className="mt-1 text-sm text-ink-600">{r.what}</p>
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          ))}
      </div>
    </div>
  );
}

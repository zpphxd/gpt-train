import Link from "next/link";
import { getAllChapters } from "@/lib/chapters";
import { GptDemo } from "@/components/GptDemo";

export default function Home() {
  const chapters = getAllChapters();
  return (
    <div className="grid gap-12 lg:grid-cols-[1.2fr_1fr]">
      <section>
        <h1 className="font-serif text-4xl font-bold leading-tight tracking-tight text-ink-900 sm:text-5xl">
          Build GPT-2 from scratch.<br />
          <span className="text-accent-500">Understand every line.</span>
        </h1>
        <p className="mt-6 max-w-prose text-lg text-ink-600">
          This is a learn-by-doing program for a college freshman who has been told to "rebuild
          GPT-2" and wants to understand <em>every</em> piece. You read a chapter, every buzzword
          is clickable, and at the end of each chapter you finish a Colab notebook that physically
          builds the next piece of the model. By Chapter 20 you've trained a 124M-parameter
          transformer the same way Karpathy did.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/chapter/0"
            className="rounded-lg bg-ink-900 px-5 py-3 font-medium text-white shadow-sm transition-colors hover:bg-ink-800"
          >
            Start with Chapter 0 →
          </Link>
          <Link
            href="/about"
            className="rounded-lg border border-ink-200 bg-white px-5 py-3 font-medium text-ink-800 transition-colors hover:bg-ink-50"
          >
            How to use this site
          </Link>
        </div>

        <div className="mt-12 rounded-lg border border-ink-200 bg-ink-50 p-5">
          <div className="font-mono text-xs uppercase tracking-wide text-ink-400">How it works</div>
          <ul className="mt-3 space-y-2 text-sm text-ink-800">
            <li><strong>Hover</strong> any underlined buzzword → 1-line definition.</li>
            <li><strong>Click</strong> it → full deep-dive page (intuition, math, code, related terms).</li>
            <li><strong>Play</strong> with the sliders on interactive diagrams. Change the variable. See what breaks.</li>
            <li><strong>Open the Colab</strong> button at the end of each chapter → fill in the code, train the model.</li>
            <li><strong>Cmd-K</strong> to fuzzy-search the whole glossary from anywhere.</li>
          </ul>
        </div>

        <div className="mt-8">
          <GptDemo />
        </div>
      </section>

      <section>
        <h2 className="font-serif text-xl font-semibold text-ink-900">The path</h2>
        <p className="mt-2 text-sm text-ink-600">21 chapters, each one buildable in a sitting.</p>
        <ol className="mt-4 space-y-1">
          {chapters.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/chapter/${c.chapter}`}
                className={`flex items-baseline justify-between gap-3 rounded-md px-3 py-2 transition-colors hover:bg-ink-50 ${
                  c.status === "complete" ? "border-l-2 border-accent-500" : ""
                }`}
              >
                <span>
                  <span className="font-mono text-xs text-ink-400">
                    {String(c.chapter).padStart(2, "0")}
                  </span>
                  <span className="ml-3 text-ink-900">{c.title}</span>
                </span>
                <span className="font-mono text-xs uppercase text-ink-400">
                  {c.status === "complete" ? "ready" : "stub"}
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

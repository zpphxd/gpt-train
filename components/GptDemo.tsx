"use client";

import { useEffect, useRef, useState } from "react";

type Status = "idle" | "loading" | "ready" | "generating" | "error";

type Pipe = (text: string, opts: Record<string, unknown>) => Promise<Array<{ generated_text: string }>>;

export function GptDemo() {
  const [status, setStatus] = useState<Status>("idle");
  const [prompt, setPrompt] = useState("Once upon a time, in a small village,");
  const [output, setOutput] = useState("");
  const [progress, setProgress] = useState(0);
  const [err, setErr] = useState<string | null>(null);
  const pipeRef = useRef<Pipe | null>(null);

  async function loadModel() {
    setStatus("loading");
    setErr(null);
    try {
      const url = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.0.2";
      // Dynamic ESM import from CDN — bypass TS resolver
      const dynamicImport = new Function("u", "return import(u)") as (u: string) => Promise<unknown>;
      const mod = (await dynamicImport(url)) as {
        pipeline: (task: string, model: string, opts?: Record<string, unknown>) => Promise<Pipe>;
        env: { allowLocalModels: boolean; useBrowserCache: boolean };
      };
      mod.env.allowLocalModels = false;
      mod.env.useBrowserCache = true;
      pipeRef.current = await mod.pipeline("text-generation", "Xenova/gpt2", {
        progress_callback: (p: { progress?: number; status?: string }) => {
          if (typeof p.progress === "number") setProgress(p.progress);
        },
      });
      setStatus("ready");
    } catch (e) {
      console.error(e);
      setErr(String(e));
      setStatus("error");
    }
  }

  async function run() {
    if (!pipeRef.current) return;
    setStatus("generating");
    setOutput("");
    try {
      const out = await pipeRef.current(prompt, {
        max_new_tokens: 50,
        temperature: 0.9,
        top_k: 50,
        do_sample: true,
      });
      setOutput(out?.[0]?.generated_text ?? "");
    } catch (e) {
      console.error(e);
      setErr(String(e));
    } finally {
      setStatus("ready");
    }
  }

  useEffect(() => {
    return () => {
      pipeRef.current = null;
    };
  }, []);

  return (
    <div className="rounded-xl border border-ink-200 bg-white p-5 shadow-sm">
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold text-ink-900">Try the model you&apos;re going to build</h3>
        <span className="font-mono text-xs text-ink-400">GPT-2 small · 124M · in your browser</span>
      </div>
      <p className="mb-3 text-sm text-ink-600">
        This is the actual OpenAI GPT-2 124M, loaded into your browser via{" "}
        <a
          href="https://huggingface.co/Xenova/gpt2"
          target="_blank"
          rel="noopener noreferrer"
          className="text-accent-600 hover:underline"
        >
          Transformers.js
        </a>
        . By Chapter 20 you&apos;ll have trained one of these yourself.
      </p>

      {status === "idle" && (
        <button
          type="button"
          onClick={loadModel}
          className="rounded-md bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-ink-800"
        >
          Load the model (~250 MB, cached after first load)
        </button>
      )}

      {status === "loading" && (
        <div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-ink-100">
            <div
              className="h-full bg-accent-500 transition-all"
              style={{ width: `${Math.round(progress)}%` }}
            />
          </div>
          <div className="mt-2 text-xs text-ink-400">
            Downloading weights… {Math.round(progress)}%
          </div>
        </div>
      )}

      {(status === "ready" || status === "generating") && (
        <div>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            rows={3}
            className="w-full rounded-md border border-ink-200 p-3 font-mono text-sm focus:border-accent-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={run}
            disabled={status === "generating"}
            className="mt-3 rounded-md bg-ink-900 px-4 py-2 text-sm font-medium text-white hover:bg-ink-800 disabled:opacity-60"
          >
            {status === "generating" ? "Generating…" : "Generate 50 tokens"}
          </button>
          {output && (
            <pre className="mt-4 whitespace-pre-wrap rounded-md bg-ink-50 p-3 font-mono text-sm text-ink-800">
              {output}
            </pre>
          )}
        </div>
      )}

      {status === "error" && (
        <div className="text-sm text-red-600">
          Couldn&apos;t load the demo: <code>{err}</code>. The course works fine without it — move on
          to Chapter 0.
        </div>
      )}
    </div>
  );
}

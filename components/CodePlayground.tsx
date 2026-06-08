"use client";

import { Sandpack } from "@codesandbox/sandpack-react";

type Mode = "js" | "python";

export function CodePlayground({
  mode = "js",
  files,
  height = 360,
}: {
  mode?: Mode;
  files: Record<string, string>;
  height?: number;
}) {
  if (mode === "python") {
    return (
      <div className="my-6 not-prose">
        <div className="rounded-md border border-ink-200 bg-ink-50 p-3 text-sm text-ink-600">
          <div className="font-mono text-xs uppercase tracking-wide text-ink-400">
            Python sandbox (Pyodide)
          </div>
          <pre className="mt-2 overflow-x-auto rounded bg-ink-900 p-3 text-xs text-ink-100">
            <code>{files["main.py"]}</code>
          </pre>
          <p className="mt-2 text-xs italic text-ink-600">
            In-browser Python via Pyodide. Copy this into a Jupyter notebook or the chapter Colab
            to run with PyTorch.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="my-6 not-prose">
      <Sandpack
        template="vanilla"
        files={files}
        options={{
          showLineNumbers: true,
          editorHeight: height,
          showTabs: true,
        }}
      />
    </div>
  );
}

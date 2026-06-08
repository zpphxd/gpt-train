"use client";

import { useEffect, useRef, useState } from "react";
import * as d3 from "d3";
import { ParamSlider } from "./ParamSlider";

type AttentionData = {
  tokens: string[];
  heads: Record<string, number[][][]>;
};

export function AttentionViz({ src = "/viz-data/attention-example.json" }: { src?: string }) {
  const [data, setData] = useState<AttentionData | null>(null);
  const [nHead, setNHead] = useState(4);
  const [selectedHead, setSelectedHead] = useState(0);
  const ref = useRef<SVGSVGElement>(null);

  useEffect(() => {
    fetch(src)
      .then((r) => r.json())
      .then((d: AttentionData) => setData(d))
      .catch(() => setData(null));
  }, [src]);

  useEffect(() => {
    if (!data || !ref.current) return;
    const heads = data.heads[String(nHead)];
    if (!heads) return;
    const matrix = heads[Math.min(selectedHead, heads.length - 1)];
    drawHeatmap(ref.current, data.tokens, matrix);
  }, [data, nHead, selectedHead]);

  if (!data) {
    return (
      <div className="my-6 rounded-lg border border-ink-200 bg-ink-50 p-6 text-sm text-ink-600 not-prose">
        Loading attention example… (if this hangs, run <code>npm run viz-data</code>)
      </div>
    );
  }

  const headsAvailable = data.heads[String(nHead)]?.length ?? 0;

  return (
    <div className="my-6 rounded-lg border border-ink-200 bg-white p-4 not-prose">
      <div className="mb-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <h4 className="font-semibold text-ink-900">Attention pattern playground</h4>
        <span className="text-xs text-ink-400">
          fixed sentence · {data.tokens.length} tokens
        </span>
      </div>
      <div className="grid gap-4 lg:grid-cols-[260px_1fr]">
        <div>
          <ParamSlider
            label="n_head"
            min={1}
            max={8}
            value={nHead}
            onChange={(v) => {
              setNHead(v);
              setSelectedHead(0);
            }}
          />
          <ParamSlider
            label="active head"
            min={0}
            max={Math.max(0, headsAvailable - 1)}
            value={selectedHead}
            onChange={setSelectedHead}
          />
          <p className="mt-2 text-xs text-ink-600">
            Each cell is the attention weight from the row token to the column token. Darker =
            higher weight. Try the same head at different n_head values — the same words attend to
            different neighbors as the model splits attention into more (smaller) subspaces.
          </p>
        </div>
        <svg ref={ref} viewBox="0 0 360 360" className="w-full max-w-[420px] mx-auto" />
      </div>
    </div>
  );
}

function drawHeatmap(svg: SVGSVGElement, tokens: string[], matrix: number[][]) {
  const sel = d3.select(svg);
  sel.selectAll("*").remove();
  const size = 360;
  const pad = 60;
  const grid = size - pad;
  const n = tokens.length;
  const cell = grid / n;

  const color = d3.scaleSequential<string>(d3.interpolateBlues).domain([0, 1]);

  const g = sel.append("g").attr("transform", `translate(${pad}, ${pad})`);

  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n; j++) {
      const w = matrix[i]?.[j] ?? 0;
      g.append("rect")
        .attr("x", j * cell)
        .attr("y", i * cell)
        .attr("width", cell - 1)
        .attr("height", cell - 1)
        .attr("fill", color(w))
        .attr("stroke", "#fff");
    }
  }

  // row labels
  sel.append("g")
    .attr("transform", `translate(${pad - 6}, ${pad + cell / 2})`)
    .selectAll("text")
    .data(tokens)
    .join("text")
    .attr("y", (_, i) => i * cell)
    .attr("text-anchor", "end")
    .attr("alignment-baseline", "middle")
    .style("font-family", "ui-monospace, Menlo, monospace")
    .style("font-size", "10px")
    .style("fill", "#475569")
    .text((d) => d);

  // col labels
  sel.append("g")
    .attr("transform", `translate(${pad + cell / 2}, ${pad - 6})`)
    .selectAll("text")
    .data(tokens)
    .join("text")
    .attr("x", (_, i) => i * cell)
    .attr("text-anchor", "start")
    .attr("transform", (_, i) => `rotate(-45, ${i * cell}, 0)`)
    .style("font-family", "ui-monospace, Menlo, monospace")
    .style("font-size", "10px")
    .style("fill", "#475569")
    .text((d) => d);
}

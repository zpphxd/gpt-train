"use client";

import { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { ParamSlider } from "./ParamSlider";

type Curve = { lr: number; values: { step: number; loss: number }[] };
type LossData = { curves: Curve[] };

export function LossCurveViz({ src = "/viz-data/loss-curves.json" }: { src?: string }) {
  const [data, setData] = useState<LossData | null>(null);
  const [lrIdx, setLrIdx] = useState(2);

  useEffect(() => {
    fetch(src)
      .then((r) => r.json())
      .then(setData)
      .catch(() => setData(null));
  }, [src]);

  if (!data) {
    return (
      <div className="my-6 rounded-lg border border-ink-200 bg-ink-50 p-6 text-sm text-ink-600 not-prose">
        Loading loss curves…
      </div>
    );
  }

  const curve = data.curves[Math.min(lrIdx, data.curves.length - 1)];
  const lr = curve.lr;

  return (
    <div className="my-6 rounded-lg border border-ink-200 bg-white p-4 not-prose">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="font-semibold text-ink-900">Learning-rate playground</h4>
        <span className="font-mono text-xs text-ink-400">lr = {lr}</span>
      </div>
      <ParamSlider
        label="learning rate"
        min={0}
        max={data.curves.length - 1}
        value={lrIdx}
        onChange={setLrIdx}
      />
      <div className="mt-3 h-64">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={curve.values}>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="step" stroke="#94a3b8" fontSize={11} />
            <YAxis stroke="#94a3b8" fontSize={11} />
            <Tooltip />
            <Legend />
            <Line type="monotone" dataKey="loss" stroke="#0ea5e9" strokeWidth={2} dot={false} name={`loss @ lr=${lr}`} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <p className="mt-2 text-xs italic text-ink-600">
        Too small → loss barely moves. Too big → it diverges. The “sweet spot” band is narrow and
        depends on batch size, init, and model width. (These curves are pre-recorded — real
        training happens in the Colab.)
      </p>
    </div>
  );
}

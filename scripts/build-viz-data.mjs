// Generates the precomputed JSON the AttentionViz and LossCurveViz components fetch.
// These are entirely synthetic — they illustrate the qualitative shape of attention
// patterns and loss curves without us having to ship a trained model.

import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "public", "viz-data");
fs.mkdirSync(OUT, { recursive: true });

// Deterministic PRNG so the visualizations are stable across builds.
function mulberry32(seed) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ------- Attention example ----------
// A fixed sentence and synthetic attention patterns at varying n_head counts.
// We construct each head to be either "previous-token-y", "look-far-back-y", or "diffuse"
// — a stylization of patterns trained transformers actually develop.

const tokens = ["The", "cat", "we", "adopted", "from", "the", "shelter", "is"];
const T = tokens.length;

function softmaxRow(row) {
  const maxV = Math.max(...row);
  const exps = row.map((v) => Math.exp(v - maxV));
  const sum = exps.reduce((a, b) => a + b, 0);
  return exps.map((e) => e / sum);
}

function makeHead(kind, rng) {
  const scores = Array.from({ length: T }, () => Array(T).fill(0));
  for (let i = 0; i < T; i++) {
    for (let j = 0; j <= i; j++) {
      if (kind === "previous") scores[i][j] = j === i - 1 ? 3 : j === i ? 0.5 : -2 + (rng() - 0.5);
      else if (kind === "far-back") scores[i][j] = j === 0 ? 2 : j === i ? 0.4 : -1 + (rng() - 0.5);
      else if (kind === "self") scores[i][j] = j === i ? 3 : -2 + (rng() - 0.5);
      else scores[i][j] = (rng() - 0.5) * 1.5; // diffuse
    }
    for (let j = i + 1; j < T; j++) scores[i][j] = -1e9; // causal mask
  }
  return scores.map(softmaxRow);
}

const KINDS_BY_NHEAD = {
  "1": ["diffuse"],
  "2": ["previous", "far-back"],
  "3": ["previous", "far-back", "self"],
  "4": ["previous", "far-back", "self", "diffuse"],
  "6": ["previous", "far-back", "self", "diffuse", "previous", "far-back"],
  "8": ["previous", "far-back", "self", "diffuse", "previous", "far-back", "self", "diffuse"],
};

const heads = {};
for (const [n, kinds] of Object.entries(KINDS_BY_NHEAD)) {
  const rng = mulberry32(parseInt(n) * 1000);
  heads[n] = kinds.map((k) => makeHead(k, rng));
}

fs.writeFileSync(
  path.join(OUT, "attention-example.json"),
  JSON.stringify({ tokens, heads }, null, 0)
);

// ------- Loss curves ----------
// Five synthetic training curves at different LRs, showing under-training, sweet spot, and divergence.

function makeCurve(lr) {
  const steps = 200;
  const out = [];
  // Loss ~= 8 * exp(-step * effectiveness) + noise; effectiveness peaks ~3e-4
  const ideal = 3e-4;
  const ratio = lr / ideal;
  const effectiveness = ratio < 1 ? ratio : ratio > 8 ? -0.5 : 1.0 - Math.log10(ratio) * 0.5;
  const rng = mulberry32(Math.floor(lr * 1e7));
  let loss = 8.0;
  for (let s = 0; s < steps; s++) {
    if (effectiveness < 0) {
      // diverging
      loss = Math.min(20, loss + 0.05 * Math.abs(effectiveness) + (rng() - 0.5) * 0.2);
    } else {
      loss = loss * Math.exp(-effectiveness * 0.04) + (rng() - 0.5) * 0.05;
      loss = Math.max(2.5, loss);
    }
    out.push({ step: s, loss: Number(loss.toFixed(3)) });
  }
  return { lr, values: out };
}

const lrs = [1e-5, 5e-5, 3e-4, 1e-3, 3e-3];
const curves = lrs.map(makeCurve);
fs.writeFileSync(
  path.join(OUT, "loss-curves.json"),
  JSON.stringify({ curves }, null, 0)
);

console.log(`wrote ${Object.keys(heads).length} attention configs and ${curves.length} loss curves to public/viz-data/`);

// Generates Colab-compatible Jupyter notebook stubs for each chapter,
// with a banner cell, the chapter's milestone, a setup cell, and a TODO outline.
import fs from "node:fs";
import path from "node:path";

const OUT = path.join(process.cwd(), "notebooks");
fs.mkdirSync(OUT, { recursive: true });

const md = (lines) => ({
  cell_type: "markdown",
  metadata: {},
  source: lines.join("\n").split("\n").map((l) => l + "\n"),
});
const code = (lines) => ({
  cell_type: "code",
  execution_count: null,
  metadata: {},
  outputs: [],
  source: lines.join("\n").split("\n").map((l) => l + "\n"),
});

const SETUP = code([
  "# Setup — run this once at the start of every notebook in this course.",
  "import math, torch, torch.nn as nn, torch.nn.functional as F",
  "from dataclasses import dataclass",
  "torch.manual_seed(1337)",
  "device = 'cuda' if torch.cuda.is_available() else 'mps' if torch.backends.mps.is_available() else 'cpu'",
  "print('device:', device)",
]);

const banner = (n, title, milestone) =>
  md([
    `# Chapter ${String(n).padStart(2, "0")} — ${title}`,
    "",
    `> **Milestone:** ${milestone}`,
    "",
    "Open the matching chapter in the GPT Train site for the prose and the clickable glossary.",
  ]);

const notebooks = [
  {
    file: "ch01_tensors.ipynb",
    chapter: 1,
    title: "Tensors",
    milestone: "Read any tensor shape in nanoGPT and explain what each dimension represents.",
    body: [
      md(["## 1.1 — Shapes"]),
      code([
        "x = torch.randn(8, 32, 768)  # (B, T, C) — fill in B, T, C from comments",
        "# TODO: print x.shape, x.dtype, x.device",
      ]),
      md(["## 1.2 — Broadcasting"]),
      code([
        "a = torch.arange(3).float()                # (3,)",
        "b = torch.arange(6).reshape(2, 3).float()  # (2, 3)",
        "# TODO: predict (a + b).shape, then verify",
      ]),
      md(["## 1.3 — Matmul"]),
      code([
        "Q = torch.randn(2, 4, 16)  # (B, T, C)",
        "K = torch.randn(2, 4, 16)",
        "# TODO: produce the (B, T, T) attention-score matrix",
      ]),
    ],
  },
  {
    file: "ch02_micrograd.ipynb",
    chapter: 2,
    title: "Autograd from scratch",
    milestone: "Implement reverse-mode automatic differentiation in ~150 lines.",
    body: [
      md(["## 2.1 — The Value class"]),
      code([
        "class Value:",
        "    def __init__(self, data, _children=(), _op=''):",
        "        self.data = data",
        "        self.grad = 0.0",
        "        self._backward = lambda: None",
        "        self._prev = set(_children)",
        "        self._op = _op",
        "",
        "    # TODO: implement __add__, __mul__, tanh, backward()",
      ]),
    ],
  },
  {
    file: "ch03_backprop.ipynb",
    chapter: 3,
    title: "Backpropagation",
    milestone: "Hand-derive the gradient of cross-entropy through a two-layer MLP.",
    body: [
      md(["## 3.1 — Numeric vs analytic gradient"]),
      code([
        "# TODO: pick a simple function f(x, y, z) and compute df/dx by both",
        "#  (a) finite-difference (numerical)",
        "#  (b) chain rule by hand",
        "# Verify they match to ~1e-4.",
      ]),
    ],
  },
  {
    file: "ch04_first_nn.ipynb",
    chapter: 4,
    title: "Your first neural network",
    milestone: "Train an MLP on a toy dataset and watch the loss go down.",
    body: [
      md(["## 4.1 — A 2-layer MLP"]),
      code([
        "model = nn.Sequential(nn.Linear(2, 16), nn.Tanh(), nn.Linear(16, 1))",
        "# TODO: generate a toy dataset, write a training loop, plot loss",
      ]),
    ],
  },
  {
    file: "ch05_mlp_embeddings.ipynb",
    chapter: 5,
    title: "MLP language model (makemore)",
    milestone: "Train a Bengio-style language model on names.",
    body: [
      md(["## 5.1 — The embedding table"]),
      code([
        "vocab_size = 27  # 26 letters + .",
        "C = nn.Embedding(vocab_size, 10)",
        "# TODO: build the MLP, train on names.txt (download from Karpathy's repo), sample new names",
      ]),
    ],
  },
  {
    file: "ch06_activations.ipynb",
    chapter: 6,
    title: "Activations, init, gradients",
    milestone: "Diagnose dead layers by plotting activation histograms.",
    body: [
      md(["## 6.1 — Activation histograms"]),
      code([
        "# TODO: run a forward pass through your Chapter 5 MLP",
        "#  - plot histogram of pre-activations at each layer",
        "#  - swap activation: tanh -> relu -> gelu, observe differences",
      ]),
    ],
  },
  {
    file: "ch07_normalization.ipynb",
    chapter: 7,
    title: "BatchNorm and LayerNorm",
    milestone: "Implement both from scratch and verify against nn.LayerNorm.",
    body: [
      md(["## 7.1 — LayerNorm from scratch"]),
      code([
        "class MyLayerNorm(nn.Module):",
        "    def __init__(self, C, eps=1e-5):",
        "        super().__init__()",
        "        self.gamma = nn.Parameter(torch.ones(C))",
        "        self.beta = nn.Parameter(torch.zeros(C))",
        "        self.eps = eps",
        "    def forward(self, x):",
        "        # TODO: normalize x along the last axis, scale by gamma, shift by beta",
        "        pass",
      ]),
    ],
  },
  {
    file: "ch08_wavenet.ipynb",
    chapter: 8,
    title: "WaveNet — depth and receptive field",
    milestone: "Build a hierarchical model and watch the receptive field grow with depth.",
    body: [
      md(["## 8.1 — Hierarchical layers"]),
      code([
        "# TODO: implement Karpathy's makemore-WaveNet variant",
        "#  - flatten pairs of timesteps at each layer",
        "#  - compare to flat MLP of equivalent params",
      ]),
    ],
  },
  {
    file: "ch09_bpe.ipynb",
    chapter: 9,
    title: "Build the GPT tokenizer",
    milestone: "Implement BPE from scratch; load real GPT-2 tokenizer and compare.",
    body: [
      md(["## 9.1 — Pair frequency"]),
      code([
        "text = 'aaabdaaabac'.encode('utf-8')",
        "# TODO: count adjacent byte pairs, find most frequent, merge, repeat",
      ]),
      md(["## 9.2 — Verify against tiktoken"]),
      code([
        "# !pip install tiktoken",
        "import tiktoken",
        "enc = tiktoken.get_encoding('gpt2')",
        "print(enc.encode('hello transformer'))",
      ]),
    ],
  },
  {
    file: "ch10_embeddings.ipynb",
    chapter: 10,
    title: "Token + position embeddings",
    milestone: "Implement the input layer of a transformer.",
    body: [
      md(["## 10.1 — wte and wpe"]),
      code([
        "vocab_size, T, C = 50257, 1024, 768",
        "wte = nn.Embedding(vocab_size, C)",
        "wpe = nn.Embedding(T, C)",
        "# TODO: given input_ids of shape (B, T), produce x of shape (B, T, C)",
      ]),
    ],
  },
  {
    file: "ch11_self_attention.ipynb",
    chapter: 11,
    title: "Self-attention",
    milestone: "Match torch.nn.functional.scaled_dot_product_attention exactly.",
    body: [
      md(["## 11.1 — Single-head attention"]),
      code([
        "B, T, C = 2, 8, 16",
        "x = torch.randn(B, T, C)",
        "W_q = nn.Linear(C, C, bias=False)",
        "W_k = nn.Linear(C, C, bias=False)",
        "W_v = nn.Linear(C, C, bias=False)",
        "# TODO: compute Q, K, V; scaled dot product; causal mask; softmax; @ V",
        "# Verify against F.scaled_dot_product_attention(Q, K, V, is_causal=True)",
      ]),
      md(["## 11.2 — Break the causal mask and watch the val loss explode"]),
      code([
        "# TODO: train two tiny GPTs, one with and one without the causal mask.",
        "# Without it, train loss -> ~0, val loss -> garbage.",
      ]),
    ],
  },
  {
    file: "ch12_multi_head.ipynb",
    chapter: 12,
    title: "Multi-head attention",
    milestone: "Implement multi-head attention as one fused matmul.",
    body: [
      md(["## 12.1 — Fused QKV"]),
      code([
        "class MultiHeadAttention(nn.Module):",
        "    def __init__(self, C, n_head):",
        "        super().__init__()",
        "        assert C % n_head == 0",
        "        self.n_head = n_head",
        "        self.head_dim = C // n_head",
        "        self.qkv = nn.Linear(C, 3 * C)",
        "        self.proj = nn.Linear(C, C)",
        "    def forward(self, x):",
        "        # TODO: produce Q, K, V each shape (B, n_head, T, head_dim)",
        "        # TODO: scaled dot-product attention per head, then concat back to (B, T, C)",
        "        pass",
      ]),
    ],
  },
  {
    file: "ch13_positions.ipynb",
    chapter: 13,
    title: "Positional encoding",
    milestone: "Compare learned positions, sinusoidal, and RoPE.",
    body: [
      md(["## 13.1 — Show that attention is permutation-invariant without positions"]),
      code([
        "# TODO: pass (token_ids) and (shuffled token_ids) through the same model w/o wpe.",
        "# Confirm outputs differ only by permutation.",
      ]),
    ],
  },
  {
    file: "ch14_block.ipynb",
    chapter: 14,
    title: "The transformer block",
    milestone: "Build a single GPT-2 block in ~30 lines.",
    body: [
      md(["## 14.1 — The block"]),
      code([
        "class Block(nn.Module):",
        "    def __init__(self, C, n_head):",
        "        super().__init__()",
        "        self.ln1 = nn.LayerNorm(C)",
        "        self.attn = MultiHeadAttention(C, n_head)",
        "        self.ln2 = nn.LayerNorm(C)",
        "        self.mlp = nn.Sequential(nn.Linear(C, 4*C), nn.GELU(), nn.Linear(4*C, C))",
        "    def forward(self, x):",
        "        # TODO: x = x + attn(ln1(x))",
        "        # TODO: x = x + mlp(ln2(x))",
        "        pass",
      ]),
    ],
  },
  {
    file: "ch15_tiny_gpt.ipynb",
    chapter: 15,
    title: "Train a tiny GPT on Tiny Shakespeare",
    milestone: "Validation loss < 2.0 on Tiny Shakespeare in under 5 minutes.",
    body: [
      md(["## 15.1 — Tiny Shakespeare"]),
      code([
        "# !wget https://raw.githubusercontent.com/karpathy/char-rnn/master/data/tinyshakespeare/input.txt",
        "with open('input.txt') as f:",
        "    text = f.read()",
        "# TODO: char-level encode, train/val split, training loop, sample",
      ]),
    ],
  },
  {
    file: "ch16_optimizers.ipynb",
    chapter: 16,
    title: "Adam, AdamW, and how they differ",
    milestone: "Implement Adam from scratch; benchmark vs torch.optim.AdamW.",
    body: [
      md(["## 16.1 — Adam from scratch"]),
      code([
        "# TODO: maintain per-parameter m, v running estimates",
        "# TODO: bias correction with (1 - beta**t)",
        "# TODO: parameter update",
      ]),
    ],
  },
  {
    file: "ch17_lr_schedule.ipynb",
    chapter: 17,
    title: "Warmup, cosine decay, grad clipping",
    milestone: "Plot the LR schedule and ablate each piece.",
    body: [
      md(["## 17.1 — The schedule"]),
      code([
        "def get_lr(step, *, peak_lr=3e-4, warmup=715, total=19073, min_lr=3e-5):",
        "    # TODO: linear warmup, then cosine to min_lr, then constant min_lr",
        "    pass",
      ]),
    ],
  },
  {
    file: "ch18_mixed_precision.ipynb",
    chapter: 18,
    title: "bfloat16 training and FlashAttention",
    milestone: "Same model, half the memory, faster.",
    body: [
      md(["## 18.1 — Autocast to bf16"]),
      code([
        "with torch.amp.autocast(device_type='cuda', dtype=torch.bfloat16):",
        "    out = model(x)",
        "    loss = F.cross_entropy(out.view(-1, vocab_size), y.view(-1))",
        "loss.backward()",
        "# TODO: time fp32 vs bf16 over 100 steps",
      ]),
    ],
  },
  {
    file: "ch19_ddp.ipynb",
    chapter: 19,
    title: "DDP and gradient accumulation",
    milestone: "Simulate a big batch with a small one via gradient accumulation.",
    body: [
      md(["## 19.1 — Gradient accumulation"]),
      code([
        "ACCUM = 4",
        "for i, (x, y) in enumerate(loader):",
        "    out = model(x)",
        "    loss = F.cross_entropy(out.view(-1, vocab_size), y.view(-1)) / ACCUM",
        "    loss.backward()",
        "    if (i + 1) % ACCUM == 0:",
        "        opt.step(); opt.zero_grad()",
      ]),
    ],
  },
  {
    file: "ch20_reproduce_gpt2.ipynb",
    chapter: 20,
    title: "Reproduce GPT-2 124M",
    milestone: "Train end-to-end on FineWeb-Edu, eval on HellaSwag.",
    body: [
      md(["## 20.1 — The full config"]),
      code([
        "@dataclass",
        "class GPTConfig:",
        "    block_size: int = 1024",
        "    vocab_size: int = 50304   # padded for nicer kernels",
        "    n_layer: int = 12",
        "    n_head: int = 12",
        "    n_embd: int = 768",
        "# TODO: wire everything together — model, data loader, optimizer, schedule, eval",
      ]),
      md(["## 20.2 — Eval on HellaSwag"]),
      code([
        "# Reference: see karpathy/build-nanogpt for the full pipeline.",
        "# Goal: reproduce ~29.5% HellaSwag accuracy at GPT-2 124M scale.",
      ]),
    ],
  },
];

for (const nb of notebooks) {
  const cells = [banner(nb.chapter, nb.title, nb.milestone), SETUP, ...nb.body];
  const ipynb = {
    cells,
    metadata: {
      kernelspec: { display_name: "Python 3", language: "python", name: "python3" },
      language_info: { name: "python", version: "3.11" },
    },
    nbformat: 4,
    nbformat_minor: 5,
  };
  fs.writeFileSync(path.join(OUT, nb.file), JSON.stringify(ipynb, null, 1));
}
console.log(`wrote ${notebooks.length} notebooks to notebooks/`);

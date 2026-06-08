// Generates glossary stub MDX files for every term referenced in the chapters
// that doesn't already have a hand-written entry. Run with: node scripts/gen-glossary-stubs.mjs

import fs from "node:fs";
import path from "node:path";

const GLOSSARY_DIR = path.join(process.cwd(), "content", "glossary");
fs.mkdirSync(GLOSSARY_DIR, { recursive: true });

// term slug -> { term display name, short one-liner, related slugs, chapter where introduced }
const stubs = {
  // chapter 2 — autograd
  "autograd": { term: "Autograd", short: "Automatic computation of gradients by tracking operations into a backward-traversable computational graph.", related: ["computational-graph", "backprop", "chain-rule"], chapter: 2 },
  "computational-graph": { term: "Computational graph", short: "The DAG of operations that produced a tensor — what autograd walks in reverse to compute gradients.", related: ["autograd", "backprop", "chain-rule"], chapter: 2 },
  "chain-rule": { term: "Chain rule", short: "The calculus identity (f∘g)' = f'(g(x))·g'(x) — the only mathematical fact backpropagation uses.", related: ["backprop", "autograd", "local-gradient"], chapter: 2 },
  "gradient": { term: "Gradient", short: "The vector of partial derivatives of a scalar loss with respect to each parameter — points in the direction of steepest loss increase.", related: ["backprop", "sgd", "loss-function"], chapter: 2 },
  "scalar": { term: "Scalar", short: "A single number — a 0-D tensor. The loss your network minimizes is always a scalar.", related: ["tensor", "loss-function"], chapter: 2 },

  // chapter 3 — backprop
  "backprop": { term: "Backpropagation", short: "The algorithm that computes gradients of a scalar loss with respect to every parameter by walking the computational graph in reverse.", related: ["autograd", "computational-graph", "chain-rule", "gradient"], chapter: 3 },
  "local-gradient": { term: "Local gradient", short: "The derivative of one node's output with respect to its direct inputs — multiplied along the graph during backprop.", related: ["backprop", "chain-rule"], chapter: 3 },
  "topological-sort": { term: "Topological sort", short: "An ordering of a DAG's nodes such that every edge goes from earlier to later — backprop processes nodes in reverse topological order.", related: ["computational-graph", "backprop"], chapter: 3 },

  // chapter 4 — first NN
  "neuron": { term: "Neuron", short: "A single computational unit: weighted sum of inputs plus a bias, passed through a nonlinear activation.", related: ["weight", "bias", "activation", "mlp"], chapter: 4 },
  "weight": { term: "Weight", short: "A learnable multiplier on an input — the bulk of a model's parameters.", related: ["parameter", "bias", "gradient"], chapter: 4 },
  "bias": { term: "Bias", short: "A learnable additive offset on a neuron's pre-activation. Lets the neuron shift its activation threshold.", related: ["weight", "neuron", "parameter"], chapter: 4 },
  "forward-pass": { term: "Forward pass", short: "Running input through the model to produce output and loss — the opposite direction of backprop.", related: ["backprop", "loss-function"], chapter: 4 },
  "loss-function": { term: "Loss function", short: "The scalar measure of how wrong the model's prediction is — the thing optimization minimizes.", related: ["cross-entropy", "gradient", "scalar"], chapter: 4 },
  "sgd": { term: "Stochastic gradient descent (SGD)", short: "The base optimization algorithm: subtract a small multiple of the gradient from each parameter, repeat.", related: ["gradient", "momentum", "adam", "adamw"], chapter: 4 },

  // chapter 5 — MLP & embeddings
  "mlp": { term: "Multi-layer perceptron (MLP)", short: "A stack of linear layers separated by nonlinear activations — the simplest nontrivial neural network.", related: ["neuron", "activation", "mlp-block"], chapter: 4 },
  "lookup-table": { term: "Lookup table", short: "An (n × d) matrix indexed by integer — the implementation behind an embedding layer.", related: ["embedding", "embedding-table"], chapter: 5 },
  "one-hot": { term: "One-hot encoding", short: "Representing a category as a vector of zeros with a single 1 at the category's index.", related: ["embedding", "vocabulary"], chapter: 5 },
  "cross-entropy": { term: "Cross-entropy loss", short: "The standard loss for classification — measures how surprised the predicted distribution is by the true label.", related: ["softmax", "loss-function", "perplexity"], chapter: 5 },
  "vocabulary": { term: "Vocabulary", short: "The complete set of tokens a model can produce. GPT-2's is ~50,257 tokens.", related: ["token", "tokenization", "bpe"], chapter: 5 },

  // chapter 6 — activations, init
  "activation": { term: "Activation", short: "A nonlinearity applied between linear layers — without it, deep stacks collapse into a single linear layer.", related: ["relu", "gelu"], chapter: 6 },
  "relu": { term: "ReLU", short: "Rectified Linear Unit: max(0, x). Cheapest and most common activation in pre-transformer networks.", related: ["activation", "gelu"], chapter: 6 },
  "gelu": { term: "GELU", short: "Gaussian Error Linear Unit — a smoothed ReLU. The activation inside every transformer MLP.", related: ["activation", "relu", "mlp-block"], chapter: 6 },
  "xavier-init": { term: "Xavier/Glorot initialization", short: "A weight initialization scheme that scales weights so activation variance is roughly preserved layer to layer.", related: ["weight", "vanishing-gradient"], chapter: 6 },
  "vanishing-gradient": { term: "Vanishing gradient", short: "When gradients shrink to near-zero as they flow backward through many layers, halting learning.", related: ["backprop", "xavier-init", "residual-connection"], chapter: 6 },
  "dropout": { term: "Dropout", short: "A regularizer that zeros random activations during training. GPT-2 uses a small amount in its MLP and attention layers.", related: ["activation", "training-loop"], chapter: 6 },

  // chapter 7 — normalization
  "batchnorm": { term: "Batch normalization", short: "Normalize each feature across the batch axis. Works for CNNs; breaks for sequence models with variable length.", related: ["layernorm", "normalization"], chapter: 7 },
  "layernorm": { term: "Layer normalization", short: "Normalize each example across the feature axis. The transformer's normalization of choice.", related: ["batchnorm", "normalization", "pre-ln"], chapter: 7 },
  "normalization": { term: "Normalization", short: "Rescaling activations to zero mean and unit variance along some axis — stabilizes training.", related: ["batchnorm", "layernorm"], chapter: 7 },
  "pre-ln": { term: "Pre-LN", short: "Applying LayerNorm before the sublayer (vs. after). Used by GPT-2; substantially more stable to train.", related: ["layernorm", "post-ln", "residual-connection"], chapter: 7 },
  "post-ln": { term: "Post-LN", short: "Applying LayerNorm after the residual addition — the original transformer paper's choice. Hard to train at depth.", related: ["layernorm", "pre-ln"], chapter: 7 },

  // chapter 8 — WaveNet
  "dilated-conv": { term: "Dilated convolution", short: "A convolution with gaps between its sampled positions — expands the receptive field exponentially with depth.", related: ["hierarchical-features", "receptive-field"], chapter: 8 },
  "hierarchical-features": { term: "Hierarchical features", short: "The idea that deeper layers in a neural network compose simpler features from earlier layers into more abstract concepts.", related: ["receptive-field", "mlp"], chapter: 8 },
  "receptive-field": { term: "Receptive field", short: "How far back in the sequence (or how wide in an image) a single output position depends on input positions.", related: ["dilated-conv"], chapter: 8 },

  // chapter 9 — BPE
  "tokenization": { term: "Tokenization", short: "The process of splitting raw text into integer token IDs the model can consume.", related: ["token", "bpe", "vocabulary", "tiktoken"], chapter: 9 },
  "bpe": { term: "Byte-pair encoding (BPE)", short: "An algorithm that greedily merges the most frequent adjacent token pairs to build a sub-word vocabulary.", related: ["tokenization", "token", "byte-fallback"], chapter: 9 },
  "byte-fallback": { term: "Byte fallback", short: "A tokenizer guarantee that any sequence of bytes can be encoded, by falling back to individual byte tokens when no merge applies.", related: ["bpe", "tokenization"], chapter: 9 },
  "tiktoken": { term: "tiktoken", short: "OpenAI's fast Rust implementation of BPE tokenization. The library `import tiktoken` you'll use to load GPT-2's tokenizer.", related: ["bpe", "tokenization"], chapter: 9 },

  // chapter 10 — embeddings revisited
  "token-embedding": { term: "Token embedding (wte)", short: "The learned (vocab × C) matrix that maps each token ID to its dense vector representation.", related: ["embedding", "embedding-table", "position-embedding"], chapter: 10 },
  "position-embedding": { term: "Position embedding (wpe)", short: "A learned (context × C) matrix that adds positional information to each token's embedding.", related: ["embedding", "positional-encoding", "learned-positions"], chapter: 10 },
  "embedding-table": { term: "Embedding table", short: "Any (categories × features) matrix used as a learnable lookup. Both `wte` and `wpe` are embedding tables.", related: ["embedding", "lookup-table"], chapter: 10 },
  "learned-positions": { term: "Learned positions", short: "Using a regular embedding table for positions, indexed 0..context_length-1. GPT-2's approach.", related: ["position-embedding", "positional-encoding", "sinusoidal"], chapter: 10 },

  // chapter 12 — multi-head
  "multi-head": { term: "Multi-head attention", short: "Run attention in parallel across n_head independent subspaces, then concatenate the outputs.", related: ["self-attention", "head-dim", "qkv-projection"], chapter: 12 },
  "qkv-projection": { term: "QKV projection", short: "The linear layer that produces Q, K, V from the input embedding. Typically a single fused (C, 3*C) matmul.", related: ["query", "key", "value", "multi-head"], chapter: 12 },
  "concat-heads": { term: "Concatenate heads", short: "After per-head attention, reshape (B, n_head, T, head_dim) back to (B, T, C) and project — recombining the parallel views.", related: ["multi-head", "head-dim"], chapter: 12 },

  // chapter 13 — positional encoding
  "positional-encoding": { term: "Positional encoding", short: "Any scheme that injects 'this token is at position i' into the model's representation.", related: ["position-embedding", "sinusoidal", "rope"], chapter: 13 },
  "sinusoidal": { term: "Sinusoidal position encoding", short: "The original transformer paper's fixed (not learned) sin/cos position scheme. Lets the model extrapolate to unseen lengths in principle.", related: ["positional-encoding", "learned-positions"], chapter: 13 },
  "rope": { term: "RoPE (Rotary Position Embedding)", short: "A modern alternative that encodes position by rotating Q and K in 2-D planes — used by Llama, Gemma, and most post-2022 models.", related: ["positional-encoding", "sinusoidal"], chapter: 13 },

  // chapter 14 — transformer block
  "residual-connection": { term: "Residual connection", short: "The y = x + f(x) pattern. Lets gradients flow directly through the network at any depth.", related: ["transformer", "vanishing-gradient", "pre-ln"], chapter: 14 },
  "mlp-block": { term: "MLP block", short: "The feedforward sublayer of a transformer: two linear layers with a GELU between, typically expanding C → 4C → C.", related: ["mlp", "gelu", "feedforward", "transformer"], chapter: 14 },
  "feedforward": { term: "Feedforward layer", short: "Another name for the MLP sublayer in a transformer block — distinguishes it from the attention sublayer.", related: ["mlp-block", "transformer"], chapter: 14 },

  // chapter 15 — tiny GPT
  "training-loop": { term: "Training loop", short: "The repeated cycle of: sample a batch, forward pass, compute loss, backward pass, optimizer step.", related: ["forward-pass", "backprop", "sgd", "adamw"], chapter: 15 },
  "validation-loss": { term: "Validation loss", short: "Loss measured on data the model wasn't trained on — the only number that actually tracks generalization.", related: ["loss-function", "perplexity"], chapter: 15 },
  "sampling": { term: "Sampling", short: "Generating output tokens by drawing from the model's probability distribution, optionally with temperature, top-k, or top-p.", related: ["softmax", "temperature", "autoregressive"], chapter: 15 },
  "perplexity": { term: "Perplexity", short: "exp(cross-entropy loss). 'How surprised' the model is by the data on average — lower is better.", related: ["cross-entropy", "validation-loss"], chapter: 15 },
  "temperature": { term: "Temperature", short: "A divisor on the logits before softmax during sampling. T → 0 sharpens to argmax, T → ∞ flattens to uniform.", related: ["softmax", "sampling"], chapter: 15 },

  // chapter 16 — optimizers
  "momentum": { term: "Momentum", short: "Accumulating an exponentially-weighted average of past gradients — smooths updates and accelerates convergence.", related: ["sgd", "adam", "adamw"], chapter: 16 },
  "adam": { term: "Adam", short: "An optimizer that maintains per-parameter running estimates of gradient mean and variance.", related: ["sgd", "adamw", "momentum"], chapter: 16 },
  "adamw": { term: "AdamW", short: "Adam with weight decay applied to the parameter itself rather than to the gradient. What GPT-2 actually uses.", related: ["adam", "weight-decay"], chapter: 16 },
  "weight-decay": { term: "Weight decay", short: "Regularization that gently pulls every parameter toward zero — discourages over-large weights.", related: ["adamw", "parameter"], chapter: 16 },

  // chapter 17 — schedule
  "lr-warmup": { term: "Learning-rate warmup", short: "Linearly ramping the learning rate from zero up to the peak over the first few hundred steps.", related: ["cosine-decay", "training-loop"], chapter: 17 },
  "cosine-decay": { term: "Cosine decay", short: "A learning-rate schedule that smoothly decreases from a peak to a small floor along a cosine curve.", related: ["lr-warmup"], chapter: 17 },
  "grad-clip": { term: "Gradient clipping", short: "Scaling the entire gradient down whenever its norm exceeds a threshold (typically 1.0) — prevents exploding updates.", related: ["gradient", "training-loop"], chapter: 17 },

  // chapter 18 — mixed precision
  "fp16": { term: "float16 (fp16)", short: "16-bit IEEE floating-point — half the memory of fp32, but limited dynamic range. Easy to overflow.", related: ["bf16", "dtype"], chapter: 18 },
  "bf16": { term: "bfloat16 (bf16)", short: "16-bit floating-point with the same exponent range as fp32 — what GPT-2 is actually trained in on modern hardware.", related: ["fp16", "dtype"], chapter: 18 },
  "flash-attention": { term: "FlashAttention", short: "An IO-aware reimplementation of attention that gives the same output with O(N) memory instead of O(N²).", related: ["self-attention", "gpu"], chapter: 18 },
  "kv-cache": { term: "KV cache", short: "Reusing previously computed keys and values during autoregressive generation, instead of recomputing them every token.", related: ["self-attention", "autoregressive"], chapter: 18 },

  // chapter 19 — distributed
  "ddp": { term: "DistributedDataParallel (DDP)", short: "PyTorch's standard data-parallel training — every GPU has a copy of the model, gradients are averaged across them.", related: ["fsdp", "gradient-accumulation"], chapter: 19 },
  "fsdp": { term: "Fully Sharded Data Parallel (FSDP)", short: "Like DDP, but also shards parameters and optimizer state across GPUs — needed when one copy doesn't fit.", related: ["ddp"], chapter: 19 },
  "gradient-accumulation": { term: "Gradient accumulation", short: "Running several forward/backward passes before the optimizer step to simulate a larger effective batch size.", related: ["micro-batch", "training-loop"], chapter: 19 },
  "micro-batch": { term: "Micro-batch", short: "Each small batch processed inside a gradient-accumulation cycle. n micro-batches make one 'effective batch'.", related: ["gradient-accumulation", "batch-dimension"], chapter: 19 },

  // chapter 20 — reproduce
  "scaling-laws": { term: "Scaling laws", short: "Empirical power laws relating test loss to compute, data, and parameter count — Kaplan et al. 2020.", related: ["chinchilla", "parameter"], chapter: 20 },
  "chinchilla": { term: "Chinchilla scaling", short: "Hoffmann et al. 2022 update to scaling laws — tokens and parameters should grow roughly in lockstep.", related: ["scaling-laws"], chapter: 20 },
  "hellaswag": { term: "HellaSwag", short: "A common-sense sentence-completion benchmark. The reference eval Karpathy uses to check the GPT-2 124M reproduction.", related: ["validation-loss"], chapter: 20 },
  "fineweb-edu": { term: "FineWeb-Edu", short: "A 1.3T-token filtered subset of CommonCrawl used to train the GPT-2 124M reproduction.", related: ["scaling-laws"], chapter: 20 },
};

let written = 0;
let skipped = 0;
for (const [slug, def] of Object.entries(stubs)) {
  const file = path.join(GLOSSARY_DIR, `${slug}.mdx`);
  if (fs.existsSync(file)) {
    skipped++;
    continue;
  }
  const frontmatter = [
    "---",
    `term: ${JSON.stringify(def.term)}`,
    `short: ${JSON.stringify(def.short)}`,
    `related: ${JSON.stringify(def.related)}`,
    `chapter: ${def.chapter}`,
    "---",
    "",
    def.short,
    "",
    "<RelatedTerms slugs={" + JSON.stringify(def.related) + "} />",
    "",
  ].join("\n");
  fs.writeFileSync(file, frontmatter);
  written++;
}

console.log(`wrote ${written} stubs, skipped ${skipped} existing entries`);

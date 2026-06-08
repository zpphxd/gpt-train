export default function About() {
  return (
    <article className="prose">
      <h1>About this program</h1>
      <p>
        <strong>Who it's for.</strong> A college freshman who has been told to "rebuild GPT-2" and
        wants to understand every aspect of it. Anyone else who learns better by clicking into
        words they don't know than by reading a 12,000-word blog post top to bottom.
      </p>
      <h2>How it's structured</h2>
      <ol>
        <li><strong>Read</strong> a chapter. ~10–20 minutes. Every blue dotted word is clickable.</li>
        <li><strong>Hover</strong> for a one-line definition. <strong>Click</strong> for the deep dive.</li>
        <li><strong>Play</strong> with the sliders on interactive diagrams.</li>
        <li>At the end of the chapter, <strong>open the Colab</strong> and finish the code.</li>
        <li>Click "mark this chapter complete." Move to the next one.</li>
      </ol>
      <h2>The build path</h2>
      <p>
        Chapters 0–8 give you the foundation Karpathy assumes you already have: tensors, autograd,
        MLPs, BatchNorm/LayerNorm. Chapters 9–15 build a tiny working GPT — tokenizer, embeddings,
        self-attention, the transformer block, causal masking, the training loop. Chapters 16–20
        scale that tiny GPT up to a real GPT-2 124M reproduction.
      </p>
      <h2>Where the actual training happens</h2>
      <p>
        Browsers can run small inference but cannot train a 124M-parameter model. Every chapter has
        an "Open in Colab" button that opens a prefilled notebook on Google's free GPU. Switch the
        runtime to a T4 GPU and you'll train alongside the chapter prose.
      </p>
      <h2>What this site won't do for you</h2>
      <p>
        It won't watch you finish the Colabs. The "mark complete" checkbox is purely on the honor
        system, saved to your browser's localStorage. The point is that you actually wrote and ran
        the code — that's how Karpathy learned it, that's how you will.
      </p>
    </article>
  );
}

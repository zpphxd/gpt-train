# GPT Train

An interactive, learn-by-doing program for rebuilding GPT-2 from scratch — the way Karpathy did it, but with a clickable glossary so you can double-click any buzzword and actually understand what it means.

**Target audience:** a college freshman who has been told to "rebuild GPT-2" and wants to understand every aspect of it. Anyone else who learns better by clicking words they don't know than by reading a 12,000-word blog post top to bottom.

By Chapter 20 you'll have written, trained, and run your own GPT-2 124M.

## How it works

- **Read** a chapter — every blue dotted word is clickable.
- **Hover** a word for the one-line definition.
- **Click** it for the deep dive — diagrams, math, code, and "related terms" so you can recurse.
- **Play** with the sliders on interactive diagrams (attention patterns, loss curves).
- **Open the Colab** button at the end of each chapter to physically build the next piece.
- **Cmd-K** to fuzzy-search the whole glossary.

## Run it locally

```bash
git clone <this repo>
cd "GPT train"
npm install
npm run dev
```

Open <http://localhost:3000>. The first load of the in-browser GPT-2 demo is ~250 MB — it caches after that.

## Build it

```bash
npm run build
npm run start
```

`npm run build` will warn about any `[[term]]` reference in the MDX that doesn't have a matching `content/glossary/<term>.mdx`. Set `GLOSS_STRICT=1 npm run build` to make those warnings hard errors.

## Project layout

```
app/
  layout.tsx              nav, progress bar, Cmd-K
  page.tsx                landing — pitch + live GPT-2 demo + chapter list
  chapter/[n]/page.tsx    dynamic chapter route, loads content/chapters/*.mdx
  glossary/               A-Z index + per-term deep dive pages
  papers/                 annotated reading list
  videos/                 Karpathy lineage
  resources/              external tutorials, repos, visualizations we link out to
  about/                  how-to-use page

components/
  Term.tsx                  the clickable buzzword (hover popover + link)
  TermPopover.tsx           the floating tooltip
  CodePlayground.tsx        Sandpack wrapper for in-browser code demos
  ColabButton.tsx           "Open in Colab" CTA
  PaperCard.tsx             embedded paper card (links to arXiv)
  VideoTimestamp.tsx        embedded YouTube iframe with seek-to timestamp
  ParamSlider.tsx           generic slider for live demos
  AttentionViz.tsx          D3 heatmap, n_head slider
  LossCurveViz.tsx          Recharts loss curve, LR slider
  MilestoneGate.tsx         the "I finished this chapter" checkbox
  CommandPalette.tsx        Cmd-K glossary search
  ProgressBar.tsx           "x of 21 chapters" indicator in the nav
  GptDemo.tsx               live GPT-2 inference via Transformers.js

content/
  chapters/                 the 21 MDX chapters
  glossary/                 every clickable term, frontmatter-driven
  papers.json               annotated reading list, indexed by arXiv id
  videos.json               Karpathy lineage with chapter mappings
  resources.json            external resources

lib/
  remark-gloss.mjs          custom MDX plugin that rewrites [[term]] into <Term slug="term">
  glossary.ts               server-side glossary loader
  chapters.ts               server-side chapter loader
  progress.ts               localStorage-backed progress tracking

notebooks/                  Colab notebook stubs, one per chapter
public/viz-data/            precomputed JSON for AttentionViz & LossCurveViz
scripts/                    one-shot generators (viz data, glossary stubs, notebook stubs)
```

## Authoring a new chapter

1. Create `content/chapters/NN-title-slug.mdx` with this frontmatter:

   ```yaml
   ---
   chapter: NN
   title: "Human-readable title"
   milestone: "What you can do after finishing this chapter."
   buzzwords: [slug-1, slug-2, ...]
   videos: [{ id: "youtubeId", start: "01:23:45", title: "..." }]
   papers: ["arxiv-id"]
   notebook: "chNN_topic.ipynb"
   status: complete | stub
   ---
   ```

2. Write the prose in MDX. To make any word clickable, wrap it in `[[brackets]]`:

   ```
   The [[self-attention]] mechanism computes scaled dot-product
   attention with a [[causal-mask]].
   ```

   The `remark-gloss` plugin auto-rewrites these to `<Term>` components. If the term doesn't have a matching `content/glossary/<slug>.mdx`, the build warns you.

3. To use an alternate display text without changing the slug: `[[slug|display text]]`.

4. Components you can drop into prose:
   - `<PaperCard id="1706.03762" />`
   - `<VideoTimestamp youtubeId="kCc8FmEb1nY" start="01:11:00" title="..." />`
   - `<CodePlayground mode="python" files={{ "main.py": "..." }} />`
   - `<AttentionViz />` (uses `public/viz-data/attention-example.json`)
   - `<LossCurveViz />` (uses `public/viz-data/loss-curves.json`)
   - `<ColabButton notebook="chNN_topic.ipynb" />`

5. Set `notebook:` in frontmatter, then create the matching stub in `notebooks/`. The Colab URL is built from `notebookBase + frontmatter.notebook`; update the base in `components/ColabButton.tsx` to point at your forked repo.

## Authoring a glossary entry

`content/glossary/<slug>.mdx`:

```yaml
---
term: Display name
short: One-line definition, shown in hover popover and Cmd-K search results.
related: [other-slug-1, other-slug-2]
chapter: 11
---

Prose deep dive here. Math, code, intuition. End with:

<RelatedTerms slugs={["other-slug-1", "other-slug-2"]} />
```

## Standing on shoulders

This site is curation, not original research. The actual learning material is:

- **Karpathy's Neural Networks: Zero to Hero** — the video playlist this whole site is paced against.
- **karpathy/nanoGPT** and **karpathy/build-nanogpt** — the canonical code.
- **bbycroft.net/llm** — the best transformer visualization on the internet, pair with chapters 14+.
- **Jay Alammar's Illustrated Transformer / GPT-2** — the canonical diagrams.
- **Sebastian Raschka's LLMs-from-scratch** — a second voice on the same path.
- **Hugging Face NLP/LLM Course** — the standard "use pre-trained models" complement.
- **Hugging Face Glossary** and **Google ML Glossary** — seed material for some short definitions.

See `/resources` in the running site for the full annotated list with licenses.

## License

MIT. Fork it, host it, share it. If you use it to teach, drop the original a star and a link.

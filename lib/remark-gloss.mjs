import { visit } from "unist-util-visit";
import fs from "node:fs";
import path from "node:path";

const GLOSSARY_DIR = path.join(process.cwd(), "content", "glossary");
const PLACEHOLDER_PATTERN = /\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g;

function slugify(s) {
  return s
    .toLowerCase()
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

let glossaryCache = null;
function getGlossarySet() {
  if (glossaryCache) return glossaryCache;
  if (!fs.existsSync(GLOSSARY_DIR)) {
    glossaryCache = new Set();
    return glossaryCache;
  }
  const files = fs.readdirSync(GLOSSARY_DIR).filter((f) => f.endsWith(".mdx"));
  glossaryCache = new Set(files.map((f) => f.replace(/\.mdx$/, "")));
  return glossaryCache;
}

/**
 * remark-gloss
 *
 * Rewrites `[[term]]` or `[[slug|display text]]` inside MDX prose into
 *   <Term slug="term">term</Term>
 *
 * Build-time validation: warns when a term has no matching
 * content/glossary/<slug>.mdx file. Set GLOSS_STRICT=1 to throw instead.
 */
export function remarkGloss() {
  const missing = new Set();
  return (tree, file) => {
    const glossary = getGlossarySet();

    visit(tree, "text", (node, index, parent) => {
      if (!parent || index == null) return;
      if (parent.type === "code" || parent.type === "inlineCode") return;

      const value = node.value;
      if (!value || !value.includes("[[")) return;

      const segments = [];
      let lastIndex = 0;
      let match;
      const re = new RegExp(PLACEHOLDER_PATTERN.source, "g");
      while ((match = re.exec(value)) !== null) {
        const [full, rawSlug, displayOverride] = match;
        const slug = slugify(rawSlug);
        const display = (displayOverride ?? rawSlug).trim();

        if (match.index > lastIndex) {
          segments.push({ type: "text", value: value.slice(lastIndex, match.index) });
        }

        if (!glossary.has(slug)) {
          missing.add(`${slug}  (in ${file?.path ?? "unknown"})`);
        }

        segments.push({
          type: "mdxJsxTextElement",
          name: "Term",
          attributes: [
            { type: "mdxJsxAttribute", name: "slug", value: slug },
          ],
          children: [{ type: "text", value: display }],
          data: { _mdxExplicitJsx: true },
        });

        lastIndex = match.index + full.length;
      }

      if (segments.length === 0) return;
      if (lastIndex < value.length) {
        segments.push({ type: "text", value: value.slice(lastIndex) });
      }

      parent.children.splice(index, 1, ...segments);
      return index + segments.length;
    });

    if (missing.size > 0) {
      const list = [...missing].sort().join("\n  - ");
      const msg = `[remark-gloss] ${missing.size} unresolved [[term]] reference(s):\n  - ${list}\n  Add content/glossary/<slug>.mdx for each.`;
      if (process.env.GLOSS_STRICT === "1") throw new Error(msg);
      console.warn(msg);
    }
  };
}

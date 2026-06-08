import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type GlossaryEntry = {
  slug: string;
  term: string;
  short: string;
  related: string[];
  chapter?: number;
  body: string;
};

const GLOSSARY_DIR = path.join(process.cwd(), "content", "glossary");

export function getAllGlossarySlugs(): string[] {
  if (!fs.existsSync(GLOSSARY_DIR)) return [];
  return fs
    .readdirSync(GLOSSARY_DIR)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => f.replace(/\.mdx$/, ""))
    .sort();
}

export function getGlossaryEntry(slug: string): GlossaryEntry | null {
  const file = path.join(GLOSSARY_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    slug,
    term: (data.term as string) ?? slug,
    short: (data.short as string) ?? "",
    related: (data.related as string[]) ?? [],
    chapter: data.chapter as number | undefined,
    body: content,
  };
}

export function getAllGlossaryEntries(): GlossaryEntry[] {
  return getAllGlossarySlugs()
    .map((s) => getGlossaryEntry(s))
    .filter((e): e is GlossaryEntry => e != null);
}

import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ChapterMeta = {
  chapter: number;
  slug: string;
  title: string;
  milestone: string;
  buzzwords: string[];
  videos: { id: string; start?: string; end?: string; title?: string }[];
  papers: string[];
  notebook?: string;
  status: "complete" | "stub";
};

const CHAPTERS_DIR = path.join(process.cwd(), "content", "chapters");

export function getAllChapters(): ChapterMeta[] {
  if (!fs.existsSync(CHAPTERS_DIR)) return [];
  const files = fs.readdirSync(CHAPTERS_DIR).filter((f) => f.endsWith(".mdx"));
  return files
    .map((f) => {
      const raw = fs.readFileSync(path.join(CHAPTERS_DIR, f), "utf8");
      const { data } = matter(raw);
      return {
        chapter: data.chapter as number,
        slug: f.replace(/\.mdx$/, ""),
        title: data.title as string,
        milestone: (data.milestone as string) ?? "",
        buzzwords: (data.buzzwords as string[]) ?? [],
        videos: (data.videos as ChapterMeta["videos"]) ?? [],
        papers: (data.papers as string[]) ?? [],
        notebook: data.notebook as string | undefined,
        status: (data.status as ChapterMeta["status"]) ?? "stub",
      };
    })
    .sort((a, b) => a.chapter - b.chapter);
}

export function getChapterBySlug(slug: string): { meta: ChapterMeta; body: string } | null {
  const file = path.join(CHAPTERS_DIR, `${slug}.mdx`);
  if (!fs.existsSync(file)) return null;
  const raw = fs.readFileSync(file, "utf8");
  const { data, content } = matter(raw);
  return {
    meta: {
      chapter: data.chapter as number,
      slug,
      title: data.title as string,
      milestone: (data.milestone as string) ?? "",
      buzzwords: (data.buzzwords as string[]) ?? [],
      videos: (data.videos as ChapterMeta["videos"]) ?? [],
      papers: (data.papers as string[]) ?? [],
      notebook: data.notebook as string | undefined,
      status: (data.status as ChapterMeta["status"]) ?? "stub",
    },
    body: content,
  };
}

export function getChapterByNumber(n: number): { meta: ChapterMeta; body: string } | null {
  const all = getAllChapters();
  const meta = all.find((c) => c.chapter === n);
  if (!meta) return null;
  return getChapterBySlug(meta.slug);
}

function tsToSeconds(t?: string): number {
  if (!t) return 0;
  const parts = t.split(":").map(Number);
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];
  if (parts.length === 2) return parts[0] * 60 + parts[1];
  return parts[0] ?? 0;
}

export function VideoTimestamp({
  youtubeId,
  start,
  title,
}: {
  youtubeId: string;
  start?: string;
  title?: string;
}) {
  const startSeconds = tsToSeconds(start);
  const src = `https://www.youtube.com/embed/${youtubeId}?start=${startSeconds}&rel=0`;
  const linkUrl = `https://www.youtube.com/watch?v=${youtubeId}${start ? `&t=${startSeconds}s` : ""}`;
  return (
    <div className="my-6 not-prose">
      {title && <div className="mb-2 text-sm font-medium text-ink-800">{title}{start && <span className="ml-2 font-mono text-xs text-ink-400">@ {start}</span>}</div>}
      <div className="aspect-video overflow-hidden rounded-lg border border-ink-200 bg-ink-900">
        <iframe
          className="h-full w-full"
          src={src}
          title={title ?? "YouTube"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <div className="mt-1 text-xs text-ink-400">
        <a href={linkUrl} target="_blank" rel="noopener noreferrer" className="hover:text-accent-600">
          Watch on YouTube ↗
        </a>
      </div>
    </div>
  );
}

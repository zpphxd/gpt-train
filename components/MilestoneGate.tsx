"use client";

import { useEffect, useState } from "react";
import { isComplete, markComplete, markIncomplete } from "@/lib/progress";

export function MilestoneGate({ chapterSlug, milestone }: { chapterSlug: string; milestone: string }) {
  const [done, setDone] = useState(false);
  useEffect(() => {
    setDone(isComplete(chapterSlug));
  }, [chapterSlug]);

  function toggle() {
    if (done) {
      markIncomplete(chapterSlug);
      setDone(false);
    } else {
      markComplete(chapterSlug);
      setDone(true);
    }
  }

  return (
    <div
      className={`my-8 rounded-lg border-2 p-5 not-prose transition-colors ${
        done ? "border-emerald-400 bg-emerald-50" : "border-dashed border-ink-200 bg-ink-50"
      }`}
    >
      <div className="text-xs font-mono uppercase tracking-wide text-ink-400">Chapter milestone</div>
      <div className="mt-1 text-base text-ink-900">{milestone}</div>
      <button
        type="button"
        onClick={toggle}
        className={`mt-3 inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors ${
          done ? "bg-emerald-500 text-white" : "bg-ink-900 text-white hover:bg-ink-800"
        }`}
      >
        <span>{done ? "✓ marked complete" : "Mark this chapter complete"}</span>
      </button>
    </div>
  );
}

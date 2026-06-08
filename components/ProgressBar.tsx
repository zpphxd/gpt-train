"use client";

import { useEffect, useState } from "react";
import { getCompletedCount } from "@/lib/progress";

export function ProgressBar({ total }: { total: number }) {
  const [count, setCount] = useState(0);
  useEffect(() => {
    setCount(getCompletedCount());
    const handler = () => setCount(getCompletedCount());
    window.addEventListener("progress-changed", handler);
    return () => window.removeEventListener("progress-changed", handler);
  }, []);
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className="flex items-center gap-2 text-xs text-ink-600">
      <div className="h-1.5 w-28 overflow-hidden rounded-full bg-ink-200">
        <div className="h-full bg-accent-500 transition-all" style={{ width: `${pct}%` }} />
      </div>
      <span className="font-mono">
        {count}/{total}
      </span>
    </div>
  );
}

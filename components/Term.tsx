"use client";

import Link from "next/link";
import { useState } from "react";
import {
  useFloating,
  useHover,
  useFocus,
  useDismiss,
  useInteractions,
  offset,
  flip,
  shift,
  autoUpdate,
  FloatingPortal,
} from "@floating-ui/react";
import { useGlossary } from "./GlossaryProvider";

export function Term({
  slug,
  children,
}: {
  slug: string;
  children: React.ReactNode;
}) {
  const glossary = useGlossary();
  const entry = glossary[slug];
  const [open, setOpen] = useState(false);

  const { refs, floatingStyles, context } = useFloating({
    open,
    onOpenChange: setOpen,
    placement: "top",
    middleware: [offset(8), flip(), shift({ padding: 8 })],
    whileElementsMounted: autoUpdate,
  });

  const hover = useHover(context, { move: false, delay: { open: 80, close: 100 } });
  const focus = useFocus(context);
  const dismiss = useDismiss(context);
  const { getReferenceProps, getFloatingProps } = useInteractions([hover, focus, dismiss]);

  const short = entry?.short ?? "No definition found yet — click to open the deep dive.";
  const term = entry?.term ?? slug;

  return (
    <>
      <Link
        href={`/glossary/${slug}`}
        ref={refs.setReference}
        {...getReferenceProps()}
        className="text-accent-600 underline decoration-dotted decoration-accent-400 underline-offset-2 hover:decoration-accent-600 hover:bg-accent-400/10 rounded-sm px-0.5 transition-colors"
        data-buzzword
      >
        {children}
      </Link>
      {open && (
        <FloatingPortal>
          <div
            ref={refs.setFloating}
            style={floatingStyles}
            {...getFloatingProps()}
            className="z-50 max-w-xs rounded-lg border border-ink-200 bg-white p-3 text-sm shadow-xl"
          >
            <div className="font-mono text-xs uppercase tracking-wide text-ink-400">{term}</div>
            <div className="mt-1 text-ink-800">{short}</div>
            <div className="mt-2 text-xs text-accent-600">Open deep dive →</div>
          </div>
        </FloatingPortal>
      )}
    </>
  );
}

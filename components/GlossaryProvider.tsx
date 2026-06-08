"use client";

import { createContext, useContext, type ReactNode } from "react";

export type GlossaryIndexEntry = { term: string; short: string };
export type GlossaryIndex = Record<string, GlossaryIndexEntry>;

const Ctx = createContext<GlossaryIndex>({});

export function GlossaryProvider({
  value,
  children,
}: {
  value: GlossaryIndex;
  children: ReactNode;
}) {
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useGlossary() {
  return useContext(Ctx);
}

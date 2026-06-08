import type { MDXComponents } from "mdx/types";
import { Term } from "@/components/Term";
import { CodePlayground } from "@/components/CodePlayground";
import { ColabButton } from "@/components/ColabButton";
import { PaperCard } from "@/components/PaperCard";
import { VideoTimestamp } from "@/components/VideoTimestamp";
import { AttentionViz } from "@/components/AttentionViz";
import { LossCurveViz } from "@/components/LossCurveViz";
import { MilestoneGate } from "@/components/MilestoneGate";
import { RelatedTerms } from "@/components/RelatedTerms";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    Term,
    CodePlayground,
    ColabButton,
    PaperCard,
    VideoTimestamp,
    AttentionViz,
    LossCurveViz,
    MilestoneGate,
    RelatedTerms,
    ...components,
  };
}

import { Blocks, BrushCleaning, Compass, ShieldCheck, TextCursorInput, Workflow } from "lucide-react";

import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  DefaultCard,
  DefaultCardContent,
  DefaultCardDescription,
  DefaultCardHeader,
  DefaultCardTitle,
} from "@/components/ui/default-card";

const features = [
  {
    icon: Blocks,
    title: "Wrapper-first UI layer",
    description:
      "shadcn/ui primitives live underneath the app, while the page itself only consumes your app-level wrappers.",
  },
  {
    icon: BrushCleaning,
    title: "Centralized design tokens",
    description:
      "Color, radius, border, and shadow decisions stay in one place so brand refreshes do not become search-and-replace projects.",
  },
  {
    icon: Workflow,
    title: "Simple section assembly",
    description:
      "Each landing block is a clean section component with local content arrays instead of a heavy configuration system.",
  },
  {
    icon: TextCursorInput,
    title: "Ready-made form wrappers",
    description:
      "Input and textarea wrappers are already in place for future lead forms without leaking primitive styles into sections.",
  },
  {
    icon: Compass,
    title: "Designed to be remixed",
    description:
      "Change the wrappers, tokens, copy, and imagery to spin this starter into a new brand quickly.",
  },
  {
    icon: ShieldCheck,
    title: "Production-focused defaults",
    description:
      "TypeScript, App Router, current Tailwind, and clean section boundaries give you a base that stays maintainable.",
  },
];

export function Features() {
  return (
    <Section id="features">
      <SectionHeading
        description="The starter is intentionally opinionated in the right places: one default aesthetic, one component path, and a structure that stays easy to reuse."
        eyebrow="Core pieces"
        title="Everything you need for a polished landing page, without the baggage."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {features.map((feature) => (
          <DefaultCard className="h-full" key={feature.title}>
            <DefaultCardHeader>
              <span className="flex size-12 items-center justify-center rounded-2xl bg-accent text-accent-foreground shadow-card">
                <feature.icon className="size-5" />
              </span>
              <DefaultCardTitle>{feature.title}</DefaultCardTitle>
            </DefaultCardHeader>
            <DefaultCardContent>
              <DefaultCardDescription>{feature.description}</DefaultCardDescription>
            </DefaultCardContent>
          </DefaultCard>
        ))}
      </div>
    </Section>
  );
}

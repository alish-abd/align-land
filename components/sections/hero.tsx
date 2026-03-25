import { ArrowRight, CheckCircle2, Layers3, Sparkles, TimerReset } from "lucide-react";

import { Section } from "@/components/shared/section";
import { DefaultBadge } from "@/components/ui/default-badge";
import { DefaultButton } from "@/components/ui/default-button";
import {
  DefaultCard,
  DefaultCardContent,
  DefaultCardDescription,
  DefaultCardHeader,
  DefaultCardTitle,
} from "@/components/ui/default-card";

const proofPoints = [
  { value: "8 sections", label: "ready to remix" },
  { value: "1 wrapper layer", label: "controls your UI" },
  { value: "0 bloat", label: "beyond the essentials" },
];

const highlights = [
  { icon: Layers3, label: "Wrapper-first components" },
  { icon: Sparkles, label: "One polished visual system" },
  { icon: TimerReset, label: "Fast to customize and ship" },
];

export function Hero() {
  return (
    <Section className="pt-14 sm:pt-20" id="top">
      <div className="grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div className="space-y-8">
          <DefaultBadge>Wrapper-first landing starter</DefaultBadge>
          <div className="space-y-6">
            <h1 className="max-w-4xl font-display text-5xl leading-none tracking-tight text-foreground sm:text-6xl lg:text-[4.5rem]">
              Ship a sharp landing page without turning the codebase into a theme engine.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
              Northstar gives you a clean App Router foundation, centralized tokens, and an app-level wrapper layer on
              top of shadcn/ui so future redesigns stay contained.
            </p>
          </div>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
            <DefaultButton asChild size="lg">
              <a href="#pricing">
                Launch with this starter
                <ArrowRight />
              </a>
            </DefaultButton>
            <a
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground hover:text-primary"
              href="#features"
            >
              Explore the building blocks
              <ArrowRight className="size-4" />
            </a>
          </div>
          <dl className="grid gap-5 sm:grid-cols-3">
            {proofPoints.map((item) => (
              <DefaultCard className="bg-white" key={item.label}>
                <DefaultCardContent className="p-5">
                  <dt className="text-sm text-muted-foreground">{item.label}</dt>
                  <dd className="mt-2 text-2xl font-semibold text-foreground">{item.value}</dd>
                </DefaultCardContent>
              </DefaultCard>
            ))}
          </dl>
        </div>
        <div className="relative">
          <div className="absolute -left-6 top-8 h-32 w-32 rounded-full bg-accent blur-3xl" />
          <div className="absolute -right-4 bottom-10 h-36 w-36 rounded-full bg-white blur-3xl" />
          <DefaultCard className="surface-grid relative overflow-hidden border-white/70">
            <DefaultCardHeader className="pb-4">
              <div className="flex items-center justify-between gap-4">
                <DefaultBadge>Live preview</DefaultBadge>
                <span className="rounded-full bg-accent px-3 py-1 text-xs font-medium text-accent-foreground">
                  Built with Next.js 16
                </span>
              </div>
              <DefaultCardTitle className="max-w-sm font-display text-3xl">
                A landing starter that is easy to restyle later.
              </DefaultCardTitle>
              <DefaultCardDescription>
                Update tokens or wrapper components once, and the whole page follows the new direction.
              </DefaultCardDescription>
            </DefaultCardHeader>
            <DefaultCardContent className="grid gap-5">
              <DefaultCard className="bg-background">
                <DefaultCardContent className="grid gap-4 p-5 sm:grid-cols-[0.9fr_1.1fr] sm:items-center">
                  <div className="space-y-2">
                    <p className="text-sm text-muted-foreground">Design system health</p>
                    <p className="text-4xl font-semibold text-foreground">94%</p>
                    <p className="text-sm leading-6 text-muted-foreground">
                      Most updates stay inside tokens, wrappers, and section copy.
                    </p>
                  </div>
                  <DefaultCard className="bg-white">
                    <DefaultCardContent className="p-4">
                      <div className="flex items-center justify-between text-sm text-muted-foreground">
                        <span>Launch prep</span>
                        <span>2.5h</span>
                      </div>
                      <div className="mt-4 h-2 rounded-full bg-muted">
                        <div className="h-2 w-[78%] rounded-full bg-primary" />
                      </div>
                      <div className="mt-4 flex items-center justify-between text-sm">
                        <span className="text-foreground">Copy refreshed</span>
                        <span className="font-semibold text-primary">Ready</span>
                      </div>
                    </DefaultCardContent>
                  </DefaultCard>
                </DefaultCardContent>
              </DefaultCard>
              <div className="grid gap-4 md:grid-cols-2">
                <DefaultCard className="bg-background">
                  <DefaultCardHeader className="pb-3">
                    <DefaultCardTitle className="text-base">Why teams keep it</DefaultCardTitle>
                  </DefaultCardHeader>
                  <DefaultCardContent className="space-y-3">
                    {highlights.map((item) => (
                      <div className="flex items-center gap-3" key={item.label}>
                        <span className="flex size-10 items-center justify-center rounded-2xl bg-white text-primary shadow-card">
                          <item.icon className="size-4" />
                        </span>
                        <span className="text-sm font-medium text-foreground">{item.label}</span>
                      </div>
                    ))}
                  </DefaultCardContent>
                </DefaultCard>
                <DefaultCard className="bg-primary text-primary-foreground">
                  <DefaultCardHeader className="pb-3">
                    <DefaultCardTitle className="text-base text-primary-foreground">Default launch path</DefaultCardTitle>
                  </DefaultCardHeader>
                  <DefaultCardContent className="space-y-3">
                    {[
                      "Swap the brand tokens",
                      "Replace the section copy",
                      "Tune the wrapper components",
                    ].map((step) => (
                      <div className="flex items-center gap-3" key={step}>
                        <CheckCircle2 className="size-4" />
                        <span className="text-sm">{step}</span>
                      </div>
                    ))}
                  </DefaultCardContent>
                </DefaultCard>
              </div>
            </DefaultCardContent>
          </DefaultCard>
        </div>
      </div>
    </Section>
  );
}

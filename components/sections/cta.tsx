import { ArrowRight, Shield, SwatchBook, WandSparkles } from "lucide-react";

import { Section } from "@/components/shared/section";
import { DefaultButton } from "@/components/ui/default-button";
import {
  DefaultCard,
  DefaultCardContent,
  DefaultCardDescription,
  DefaultCardHeader,
  DefaultCardTitle,
} from "@/components/ui/default-card";

const ctaPoints = [
  { icon: SwatchBook, label: "Retheme through tokens and wrappers" },
  { icon: WandSparkles, label: "Rewrite section copy in minutes" },
  { icon: Shield, label: "Keep the codebase clean as it grows" },
];

export function Cta() {
  return (
    <Section className="pb-12 sm:pb-16" id="cta">
      <DefaultCard className="overflow-hidden border-primary bg-foreground text-white">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.72fr]">
          <DefaultCardHeader className="p-8 sm:p-10 lg:p-12">
            <span className="text-sm font-semibold uppercase tracking-[0.18em] text-white/70">Final CTA</span>
            <DefaultCardTitle className="max-w-xl font-display text-4xl leading-tight text-white sm:text-5xl">
              Start from a reusable foundation, not from another one-off landing page.
            </DefaultCardTitle>
            <DefaultCardDescription className="max-w-2xl text-base leading-7 text-white/75 sm:text-lg">
              This starter is meant to be cloned, rebranded, and shipped repeatedly. Update the wrappers, tune the
              tokens, and keep moving.
            </DefaultCardDescription>
            <div className="pt-2">
              <DefaultButton asChild size="lg">
                <a href="mailto:hello@northstar.so?subject=Northstar%20Starter%20Inquiry">
                  Talk about your next launch
                  <ArrowRight />
                </a>
              </DefaultButton>
            </div>
          </DefaultCardHeader>
          <DefaultCardContent className="grid gap-4 border-t border-white/10 p-8 sm:p-10 lg:border-l lg:border-t-0 lg:p-12">
            {ctaPoints.map((point) => (
              <DefaultCard className="border-white/10 bg-white/5 text-white shadow-none" key={point.label}>
                <DefaultCardContent className="p-5">
                  <div className="flex items-center gap-3">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-white/10 text-white">
                      <point.icon className="size-5" />
                    </span>
                    <span className="text-sm font-medium text-white/85">{point.label}</span>
                  </div>
                </DefaultCardContent>
              </DefaultCard>
            ))}
          </DefaultCardContent>
        </div>
      </DefaultCard>
    </Section>
  );
}

import { Check } from "lucide-react";

import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { DefaultBadge } from "@/components/ui/default-badge";
import { DefaultButton } from "@/components/ui/default-button";
import {
  DefaultCard,
  DefaultCardContent,
  DefaultCardDescription,
  DefaultCardFooter,
  DefaultCardHeader,
  DefaultCardTitle,
} from "@/components/ui/default-card";

const tiers = [
  {
    name: "Solo",
    price: "$29",
    description: "For founders or freelancers who want one clean launch-ready page.",
    features: ["Full landing page starter", "Wrapper-first UI layer", "Simple brand token updates"],
  },
  {
    name: "Studio",
    price: "$79",
    description: "For small teams shipping multiple campaign pages from the same foundation.",
    features: ["Everything in Solo", "Extra form wrappers", "Priority starter updates"],
    featured: true,
  },
  {
    name: "Agency",
    price: "$149",
    description: "For repeat client work where fast reskinning and clean structure matter most.",
    features: ["Everything in Studio", "Reusable section library", "Agency-use license"],
  },
];

export function Pricing() {
  return (
    <Section id="pricing">
      <SectionHeading
        description="The pricing layout is included as a reusable section pattern. Swap the numbers and copy, or replace it entirely without touching the primitive layer."
        eyebrow="Pricing"
        title="A default pricing section that feels polished out of the box."
      />
      <div className="mt-14 grid gap-6 xl:grid-cols-3">
        {tiers.map((tier) => (
          <DefaultCard
            className={tier.featured ? "border-primary bg-white shadow-soft xl:-translate-y-3" : "h-full"}
            key={tier.name}
          >
            <DefaultCardHeader>
              <div className="flex items-center justify-between gap-4">
                <DefaultCardTitle>{tier.name}</DefaultCardTitle>
                {tier.featured ? <DefaultBadge>Most popular</DefaultBadge> : null}
              </div>
              <div className="flex items-end gap-2">
                <span className="font-display text-5xl leading-none">{tier.price}</span>
                <span className="pb-1 text-sm text-muted-foreground">/ starter</span>
              </div>
              <DefaultCardDescription>{tier.description}</DefaultCardDescription>
            </DefaultCardHeader>
            <DefaultCardContent className="space-y-4">
              {tier.features.map((feature) => (
                <div className="flex items-start gap-3" key={feature}>
                  <span className="mt-0.5 flex size-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Check className="size-3.5" />
                  </span>
                  <span className="text-sm leading-6 text-foreground">{feature}</span>
                </div>
              ))}
            </DefaultCardContent>
            <DefaultCardFooter className="pt-2">
              <DefaultButton asChild className="w-full">
                <a href="#cta">Choose {tier.name}</a>
              </DefaultButton>
            </DefaultCardFooter>
          </DefaultCard>
        ))}
      </div>
    </Section>
  );
}

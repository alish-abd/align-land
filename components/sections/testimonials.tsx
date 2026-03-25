import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  DefaultCard,
  DefaultCardContent,
  DefaultCardDescription,
  DefaultCardHeader,
  DefaultCardTitle,
} from "@/components/ui/default-card";

const testimonials = [
  {
    quote:
      "We swapped the brand, updated the wrappers, and had a new campaign page ready the same afternoon. The structure stayed calm the whole way through.",
    name: "Maya Lin",
    role: "Product marketing lead, Aster",
  },
  {
    quote:
      "The app-level button and card wrappers are the win. Our redesign touched a handful of files instead of every section component.",
    name: "Jon Ellis",
    role: "Frontend engineer, Harbor",
  },
  {
    quote:
      "It feels like a starter built by someone who has actually had to maintain landing pages after launch, not just ship a demo once.",
    name: "Sana Kapoor",
    role: "Creative director, Fieldnote",
  },
];

export function Testimonials() {
  return (
    <Section id="testimonials">
      <SectionHeading
        description="A clean starter matters most after the first launch, when the second campaign and third redesign show up."
        eyebrow="Social proof"
        title="Built for teams that want speed now and flexibility later."
      />
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <DefaultCard className="h-full" key={testimonial.name}>
            <DefaultCardHeader>
              <DefaultCardTitle className="font-display text-2xl leading-tight">&ldquo;</DefaultCardTitle>
              <DefaultCardDescription className="text-base leading-7 text-foreground">
                {testimonial.quote}
              </DefaultCardDescription>
            </DefaultCardHeader>
            <DefaultCardContent className="mt-auto">
              <p className="font-semibold text-foreground">{testimonial.name}</p>
              <p className="mt-1 text-sm text-muted-foreground">{testimonial.role}</p>
            </DefaultCardContent>
          </DefaultCard>
        ))}
      </div>
    </Section>
  );
}

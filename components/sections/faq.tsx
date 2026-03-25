import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import {
  DefaultCard,
  DefaultCardContent,
  DefaultCardHeader,
  DefaultCardTitle,
} from "@/components/ui/default-card";

const faqs = [
  {
    question: "Why use wrappers instead of raw shadcn components everywhere?",
    answer:
      "Because the wrapper layer becomes your application contract. If the design changes, you update the wrapper instead of chasing primitive usage through every section.",
  },
  {
    question: "Is this trying to be a full landing page builder?",
    answer:
      "No. The project is intentionally small. It gives you a strong default page and reusable building blocks without turning content into a configuration platform.",
  },
  {
    question: "Can I add more shadcn primitives later?",
    answer:
      "Yes. Add the primitive in components/ui, then create or extend the app-level wrapper before using it in feature sections.",
  },
  {
    question: "How do I restyle the starter for a new brand?",
    answer:
      "Start with the tokens in styles/tokens.css, then update the app-level wrappers and replace section copy or imagery as needed.",
  },
  {
    question: "Does the structure support future forms or dialogs?",
    answer:
      "Yes. Input and textarea wrappers are already included, and the same layering pattern applies when you add dialog or form primitives later.",
  },
  {
    question: "What should stay simple when extending this starter?",
    answer:
      "Keep content close to the section that renders it, avoid global variant matrices, and favor evolving the shared wrappers over inventing parallel component paths.",
  },
];

export function Faq() {
  return (
    <Section id="faq">
      <SectionHeading
        align="left"
        description="A few rules keep this starter maintainable as it grows: use wrappers first, keep tokens centralized, and resist turning simple copy into heavy configuration."
        eyebrow="FAQ"
        title="Questions teams usually ask before they adopt a starter like this."
      />
      <div className="mt-14 grid gap-6 md:grid-cols-2">
        {faqs.map((faq) => (
          <DefaultCard className="h-full" key={faq.question}>
            <DefaultCardHeader>
              <DefaultCardTitle className="text-xl">{faq.question}</DefaultCardTitle>
            </DefaultCardHeader>
            <DefaultCardContent>
              <p className="text-sm leading-7 text-muted-foreground">{faq.answer}</p>
            </DefaultCardContent>
          </DefaultCard>
        ))}
      </div>
    </Section>
  );
}

import { DefaultBadge } from "@/components/ui/default-badge";
import { cn } from "@/lib/utils";

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  className,
}: SectionHeadingProps) {
  const centered = align === "center";

  return (
    <div className={cn("flex max-w-3xl flex-col gap-4", centered ? "mx-auto items-center text-center" : "text-left", className)}>
      {eyebrow ? <DefaultBadge>{eyebrow}</DefaultBadge> : null}
      <div className="space-y-4">
        <h2 className="font-display text-3xl leading-tight text-foreground sm:text-4xl">{title}</h2>
        {description ? <p className="text-base leading-7 text-muted-foreground sm:text-lg">{description}</p> : null}
      </div>
    </div>
  );
}

import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";
import { DefaultButton } from "@/components/ui/default-button";

const navigation = [
  { href: "#features", label: "Features" },
  { href: "#testimonials", label: "Stories" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background">
      <Container>
        <div className="flex h-20 items-center justify-between gap-6">
          <SiteLogo />
          <nav className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <a
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
                href={item.href}
                key={item.href}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <DefaultButton asChild>
            <a href="#pricing">Start building</a>
          </DefaultButton>
        </div>
      </Container>
    </header>
  );
}

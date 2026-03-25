import { Container } from "@/components/shared/container";
import { SiteLogo } from "@/components/shared/site-logo";

const footerLinks = [
  { href: "#features", label: "Features" },
  { href: "#pricing", label: "Pricing" },
  { href: "#faq", label: "FAQ" },
];

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <Container className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div className="space-y-4">
          <SiteLogo />
          <p className="max-w-md text-sm leading-7 text-muted-foreground">
            A clean landing page starter for teams that want reusable sections, centralized styling, and a wrapper-first
            component architecture.
          </p>
        </div>
        <div className="space-y-4">
          <nav className="flex flex-wrap gap-5 text-sm text-muted-foreground">
            {footerLinks.map((link) => (
              <a className="hover:text-foreground" href={link.href} key={link.href}>
                {link.label}
              </a>
            ))}
          </nav>
          <p className="text-sm text-muted-foreground">© 2026 Northstar. Built with Next.js, Tailwind, and shadcn/ui.</p>
        </div>
      </Container>
    </footer>
  );
}

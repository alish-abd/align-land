import { cn } from "@/lib/utils";

type SiteLogoProps = {
  className?: string;
};

export function SiteLogo({ className }: SiteLogoProps) {
  return (
    <a className={cn("inline-flex items-center gap-3 text-foreground", className)} href="#top">
      <span className="flex size-10 items-center justify-center rounded-2xl bg-foreground shadow-card">
        <span className="relative flex size-5 items-center justify-center">
          <span className="absolute h-4 w-4 rotate-45 rounded-[0.4rem] border border-white/35" />
          <span className="absolute h-2.5 w-2.5 rounded-full bg-primary" />
        </span>
      </span>
      <span className="font-display text-xl font-semibold">Northstar</span>
    </a>
  );
}

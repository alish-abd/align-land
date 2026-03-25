import * as React from "react";

import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";

export function DefaultBadge({ className, ...props }: React.ComponentProps<typeof Badge>) {
  return (
    <Badge
      className={cn(
        "rounded-full border-border bg-white px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.18em] text-muted-foreground",
        className
      )}
      variant="outline"
      {...props}
    />
  );
}

import * as React from "react";

import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";

export function DefaultTextarea({ className, ...props }: React.ComponentProps<typeof Textarea>) {
  return <Textarea className={cn("min-h-32 rounded-2xl px-4 py-3 text-sm", className)} {...props} />;
}

import * as React from "react";

import { Input } from "@/components/ui/input";
import { cn } from "@/lib/utils";

export function DefaultInput({ className, ...props }: React.ComponentProps<typeof Input>) {
  return <Input className={cn("h-12 rounded-2xl px-4 text-sm", className)} {...props} />;
}

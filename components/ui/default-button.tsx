import * as React from "react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DefaultButtonProps = Omit<React.ComponentProps<typeof Button>, "variant">;

export function DefaultButton({ className, size = "default", ...props }: DefaultButtonProps) {
  return (
    <Button
      className={cn("rounded-full border border-transparent px-5 font-semibold tracking-tight", className)}
      size={size}
      variant="default"
      {...props}
    />
  );
}

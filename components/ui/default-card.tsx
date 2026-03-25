import * as React from "react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function DefaultCard({ className, ...props }: React.ComponentProps<typeof Card>) {
  return <Card className={cn("rounded-[calc(var(--radius)+0.25rem)] backdrop-blur-sm", className)} {...props} />;
}

export function DefaultCardHeader({ className, ...props }: React.ComponentProps<typeof CardHeader>) {
  return <CardHeader className={cn("gap-3", className)} {...props} />;
}

export function DefaultCardTitle({ className, ...props }: React.ComponentProps<typeof CardTitle>) {
  return <CardTitle className={cn("text-lg sm:text-xl", className)} {...props} />;
}

export function DefaultCardDescription({ className, ...props }: React.ComponentProps<typeof CardDescription>) {
  return <CardDescription className={cn("text-sm leading-6", className)} {...props} />;
}

export function DefaultCardContent({ className, ...props }: React.ComponentProps<typeof CardContent>) {
  return <CardContent className={cn(className)} {...props} />;
}

export function DefaultCardFooter({ className, ...props }: React.ComponentProps<typeof CardFooter>) {
  return <CardFooter className={cn(className)} {...props} />;
}

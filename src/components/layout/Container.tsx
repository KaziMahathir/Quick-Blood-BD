import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/** Centered 1440 px column with 16 / 28 / 60 px side padding (Figma QBBD v3). */
export function Container({ className, ...rest }: ComponentProps<"div">) {
  return <div className={cn("mx-auto w-full max-w-site px-4 sm:px-7 lg:px-[60px]", className)} {...rest} />;
}

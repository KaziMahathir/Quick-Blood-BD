import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "hero" | "secondary" | "ghost" | "night" | "night-outline" | "ink" | "line";
export type ButtonSize = "sm" | "md" | "lg";

interface StyleProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  /** Buttons fill their container by default, as in the prototype. */
  fullWidth?: boolean;
}

const base =
  "rounded-lg items-center justify-center gap-2 border font-semibold whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "border-transparent bg-[#A61B23] text-white shadow-sm hover:bg-[#8A141B]",
  hero: "border-transparent bg-[#A61B23] text-white font-bold text-base shadow-md hover:bg-[#8A141B]",
  secondary: "bg-white text-slate-900 border-slate-200 hover:border-slate-400 hover:bg-slate-50",
  ghost: "border-transparent bg-transparent text-[#A61B23] hover:bg-[#FDF2F4]",
  night: "border-transparent bg-white text-slate-950 hover:bg-slate-100",
  "night-outline": "bg-transparent text-white border-white/40 hover:border-white",
  ink: "border-transparent bg-[#0F172A] text-white hover:bg-[#1E293B]",
  line: "bg-white text-slate-900 border-slate-300 hover:border-slate-500",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-11 px-5 text-base",
  md: "h-[52px] px-6 text-base",
  lg: "h-14 px-8",
};

/** v3 buttons default to 48px. */
const V3: ReadonlySet<ButtonVariant> = new Set(["ink", "line"]);

/** Button look without a display class; Button/ButtonLink add one via `withDisplay`. */
function buttonStyles({ variant = "primary", size, fullWidth = true }: StyleProps = {}): string {
  const resolvedSize = size ?? (variant === "hero" ? "lg" : "md");
  const sizeClass = V3.has(variant) && !size ? "h-12 px-6 text-base leading-6" : sizes[resolvedSize];
  return cn(base, variants[variant], sizeClass, fullWidth ? "w-full" : "w-auto");
}

/** Full button classes for non-button elements (spans, anchors built elsewhere). */
export function buttonClasses(props: StyleProps = {}): string {
  return cn("inline-flex", buttonStyles(props));
}

const DISPLAY = /^(hidden|block|inline|inline-block|flex|inline-flex|grid|inline-grid|contents)$/;

/**
 * Buttons are `inline-flex` unless the caller sets its own base display class
 * (e.g. `hidden sm:inline-flex`). Both classes can't share an element: in the
 * generated CSS `inline-flex` would win over `hidden`.
 */
function withDisplay(styles: string, className?: string): string {
  const custom = className?.split(/\s+/).some((c) => DISPLAY.test(c));
  return cn(custom ? undefined : "inline-flex", styles, className);
}

type ButtonProps = StyleProps & ComponentProps<"button">;

export function Button({ variant, size, fullWidth, className, type = "button", ...rest }: ButtonProps) {
  return <button type={type} className={withDisplay(buttonStyles({ variant, size, fullWidth }), className)} {...rest} />;
}

type ButtonLinkProps = StyleProps & Omit<ComponentProps<typeof Link>, "className"> & { className?: string; children: ReactNode };

export function ButtonLink({ variant, size, fullWidth, className, ...rest }: ButtonLinkProps) {
  return <Link className={withDisplay(buttonStyles({ variant, size, fullWidth }), className)} {...rest} />;
}

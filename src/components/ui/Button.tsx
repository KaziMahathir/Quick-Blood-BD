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
  "items-center justify-center gap-2 border font-semibold whitespace-nowrap transition-colors duration-200 disabled:cursor-not-allowed disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "rounded-full border-transparent bg-brand-strong text-white shadow-cta hover:bg-ink",
  hero: "rounded-full border-transparent bg-brand text-white font-bold text-lg shadow-cta hover:bg-brand-strong",
  secondary: "rounded-full bg-raised text-ink border-line hover:border-ink",
  ghost: "rounded-full border-transparent bg-transparent text-brand-strong hover:bg-brand-soft",
  night: "rounded-full border-transparent bg-night-accent text-ink hover:bg-white",
  "night-outline": "rounded-full bg-transparent text-white border-white/50 hover:border-white",
  /* QBBD v3 buttons: 8px radius, 48px tall. */
  ink: "rounded-sm border-transparent bg-ink text-white hover:bg-black",
  line: "rounded-sm bg-white text-ink border-ink-4 hover:border-ink",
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

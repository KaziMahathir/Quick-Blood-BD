import { cn } from "@/lib/cn";

interface AvatarProps {
  /** Initials or a short glyph such as a step number. */
  text: string;
  size?: "sm" | "md" | "lg" | "xl";
  muted?: boolean;
  className?: string;
}

const sizes = {
  sm: "size-10 text-base",
  md: "size-12 text-base",
  lg: "size-16 text-[22px]",
  xl: "size-24 text-[30px]",
};

export function Avatar({ text, size = "md", muted = false, className }: AvatarProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center rounded-full font-display font-extrabold",
        muted ? "bg-subtle text-ink-muted" : "bg-blush text-brand-strong",
        sizes[size],
        className,
      )}
    >
      {text}
    </span>
  );
}

export function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

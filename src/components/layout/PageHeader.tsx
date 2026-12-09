import Link from "next/link";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Container } from "./Container";

interface PageHeaderProps {
  back?: { href: string; label: string };
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  /** Right-aligned action (e.g. "New request"). */
  action?: ReactNode;
  className?: string;
}

/** Page title block: optional back link, eyebrow, H1, muted description. */
export function PageHeader({ back, eyebrow, title, description, action, className }: PageHeaderProps) {
  return (
    <Container className={cn("pt-6 pb-5 sm:pt-12 sm:pb-6", className)}>
      {back && (
        <Link href={back.href} className="type-small text-ink-muted hover:text-ink">
          ← {back.label}
        </Link>
      )}
      <div className={cn("flex flex-wrap items-end justify-between gap-4", back && "mt-3")}>
        <div className="min-w-0">
          {eyebrow && <p className="type-eyebrow mb-2">{eyebrow}</p>}
          <h1 className="type-h2">{title}</h1>
          {description && <div className="mt-1.5 max-w-[720px] text-ink-muted">{description}</div>}
        </div>
        {action}
      </div>
    </Container>
  );
}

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
    <Container className={cn("page-start pb-6 sm:pb-8", className)}>
      {back && (
        <Link href={back.href} className="type-small text-ink-muted hover:text-ink">
          ← {back.label}
        </Link>
      )}
      <div className={cn("flex flex-wrap items-end justify-between gap-4", back && "mt-3")}>
        <div className="min-w-0">
          {eyebrow && <p className="type-eyebrow mb-2">{eyebrow}</p>}
          <h1 className="page-title">{title}</h1>
          {description && <div className="page-intro">{description}</div>}
        </div>
        {action}
      </div>
    </Container>
  );
}

import Link from "next/link";
import { cardClasses } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/** Card-sized navigation row: title, caption, chevron. */
export function LinkCard({ href, title, caption }: { href: string; title: string; caption: string }) {
  return (
    <Link href={href} className={cn(cardClasses(), "flex items-center justify-between gap-3 transition-shadow hover:shadow-card-hover")}>
      <div className="flex flex-col">
        <span className="type-title">{title}</span>
        <span className="type-cap">{caption}</span>
      </div>
      <Icon name="chevronRight" />
    </Link>
  );
}

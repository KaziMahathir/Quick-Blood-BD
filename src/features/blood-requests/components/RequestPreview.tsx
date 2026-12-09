import { Chip } from "@/components/ui/Chip";
import { buttonClasses } from "@/components/ui/Button";
import { Callout } from "@/components/ui/Callout";
import type { BloodGroup } from "@/lib/blood/blood-groups";
import { describeCompatibleGroupsInline } from "@/lib/blood/compatibility";
import { cn } from "@/lib/cn";
import { bagsLabel } from "../lib/request-display";

interface RequestPreviewProps {
  group: BloodGroup;
  units: number;
  urgency: string;
  hospitalShort: string;
  area: string;
}

/** "What donors see" — mirrors the alert card a donor receives. */
export function RequestPreview({ group, units, urgency, hospitalShort, area }: RequestPreviewProps) {
  return (
    <div className="flex flex-col gap-3.5">
      <span className="type-eyebrow">Preview: what donors see</span>
      <div aria-live="polite" className="flex flex-col gap-3 rounded-[24px] border border-line bg-raised p-5 shadow-raised">
        <div className="flex items-center justify-between">
          <Chip tone="urgent" dot>
            {urgency}
          </Chip>
          <span className="type-cap">Just now</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="type-group !text-[40px] !leading-[44px]">{group}</span>
          <div className="flex flex-col">
            <span className="type-title">
              {bagsLabel(units)} · {hospitalShort || "Hospital"}
            </span>
            <span className="type-cap">{area}</span>
          </div>
        </div>
        <span className="type-cap">Searching {describeCompatibleGroupsInline(group)} within 15 km</span>
        <span aria-hidden="true" className={cn(buttonClasses(), "h-11 pointer-events-none")}>
          I can donate
        </span>
      </div>
      <Callout>Never send money to a donor in advance. Real donors don&apos;t ask for it.</Callout>
    </div>
  );
}

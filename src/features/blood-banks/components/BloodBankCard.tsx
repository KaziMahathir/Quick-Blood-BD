import { buttonClasses } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { directionsUrl } from "../services/blood-bank.service";
import type { BloodBank } from "../types";

export function BloodBankCard({ bank }: { bank: BloodBank }) {
  const action = buttonClasses({ variant: "secondary", size: "sm" });
  return (
    <Card className="flex h-full flex-col gap-2">
      <div className="flex items-start justify-between gap-3">
        <span className="type-title">{bank.name}</span>
        <Chip tone={bank.kind === "licensed" ? "ok" : "neutral"}>{bank.kind === "licensed" ? "Licensed" : "Voluntary"}</Chip>
      </div>
      <span className="type-cap">{bank.address}</span>
      <span className="type-small">{bank.hours}</span>
      <div className="mt-auto flex gap-2 pt-1">
        {bank.phone ? (
          <a href={`tel:${bank.phone}`} className={action}>
            Call
          </a>
        ) : (
          <button type="button" disabled className={action} title="Number will be added with the verified directory">
            Call
          </button>
        )}
        {bank.placeholder ? (
          <button type="button" disabled className={action}>
            Directions
          </button>
        ) : (
          <a href={directionsUrl(bank)} target="_blank" rel="noopener noreferrer" className={action}>
            Directions
          </a>
        )}
      </div>
    </Card>
  );
}

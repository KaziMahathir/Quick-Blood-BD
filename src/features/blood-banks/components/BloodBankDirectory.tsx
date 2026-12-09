"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { cardClasses } from "@/components/ui/Card";
import { ChoiceChips } from "@/components/ui/ChoiceChips";
import { GroupLabel, Label, Select } from "@/components/ui/Field";
import { ALL_DISTRICTS } from "@/lib/geo/bangladesh";
import { cn } from "@/lib/cn";
import { BLOOD_BANK_FILTERS, type BloodBank, type BloodBankFilter } from "../types";
import { BloodBankCard } from "./BloodBankCard";

interface BloodBankDirectoryProps {
  district: string;
  banks: BloodBank[];
}

/** District (in the URL, server-filtered) + type filter (client-side) over the directory. */
export function BloodBankDirectory({ district, banks }: BloodBankDirectoryProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [filter, setFilter] = useState<BloodBankFilter>("All");

  const visible = banks.filter(
    (bank) => filter === "All" || (filter === "Blood banks" ? bank.kind === "licensed" : bank.kind === "voluntary"),
  );

  return (
    <div className="grid items-start gap-6 lg:grid-cols-[300px_minmax(0,1fr)] lg:gap-8">
      <aside aria-label="Directory filters" className={cn(cardClasses(), "flex flex-col gap-4")}>
        <div>
          <Label htmlFor="bank-district">District</Label>
          <Select
            id="bank-district"
            value={district}
            onChange={(e) => startTransition(() => router.replace(`${pathname}?district=${encodeURIComponent(e.target.value)}`, { scroll: false }))}
          >
            {ALL_DISTRICTS.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </Select>
        </div>
        <div>
          <GroupLabel>Type</GroupLabel>
          <ChoiceChips options={BLOOD_BANK_FILTERS} value={filter} onChange={setFilter} label="Type" direction="column" />
        </div>
        <p className="type-cap">Listings are examples for the prototype. Replace with the verified directory before launch.</p>
      </aside>
      <div aria-busy={pending}>
        {visible.length === 0 ? (
          <p className="py-6 text-ink-muted">No listings for {district} yet. Try a nearby district.</p>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2">
            {visible.map((bank) => (
              <li key={bank.id}>
                <BloodBankCard bank={bank} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

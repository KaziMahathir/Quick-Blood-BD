"use client";

import { usePathname, useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { SlidersHorizontal } from "lucide-react";
import { ALL_DISTRICTS } from "@/lib/geo/bangladesh";
import { BLOOD_BANK_FILTERS, type BloodBank, type BloodBankFilter } from "../types";
import { BloodBankCard } from "./BloodBankCard";

interface BloodBankDirectoryProps {
  district: string;
  banks: BloodBank[];
}

/** Top horizontal filter bar + responsive directory grid. */
export function BloodBankDirectory({ district, banks }: BloodBankDirectoryProps) {
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();
  const [filter, setFilter] = useState<BloodBankFilter>("All");

  const visible = banks.filter(
    (bank) => filter === "All" || (filter === "Blood banks" ? bank.kind === "licensed" : bank.kind === "voluntary"),
  );

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-4 sm:p-5">
        <div className="flex items-center justify-between gap-4 mb-3.5">
          <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
            <SlidersHorizontal className="w-3.5 h-3.5 text-[#E11D48]" aria-hidden="true" />
            <span>Filter directory</span>
          </div>
          <p className="text-xs font-mono text-slate-400">
            {visible.length} {visible.length === 1 ? "location" : "locations"} listed
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-center">
          <div className="sm:col-span-5">
            <select
              id="bank-district"
              aria-label="Filter by district"
              value={district}
              onChange={(e) =>
                startTransition(() =>
                  router.replace(`${pathname}?district=${encodeURIComponent(e.target.value)}`, { scroll: false }),
                )
              }
              className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#A61B23]/20 focus:border-[#A61B23] cursor-pointer"
            >
              {ALL_DISTRICTS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="sm:col-span-7 flex flex-wrap gap-2">
            {BLOOD_BANK_FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  onClick={() => setFilter(item)}
                  aria-pressed={active}
                  className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl border text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "bg-[#0F172A] border-[#0F172A] text-white"
                      : "bg-white border-slate-200 text-slate-700 hover:border-slate-300"
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div aria-busy={pending}>
        {visible.length === 0 ? (
          <div className="bg-white rounded-2xl border border-slate-200 p-8 text-center">
            <p className="text-sm font-medium text-slate-600">
              No listings for {district} yet. Try a nearby district.
            </p>
          </div>
        ) : (
          <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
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

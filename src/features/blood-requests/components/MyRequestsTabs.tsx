"use client";

import { useState, type ReactNode } from "react";
import { ChoiceChips } from "@/components/ui/ChoiceChips";

const TABS = ["Active", "Past"] as const;
type Tab = (typeof TABS)[number];

/** Active / Past switcher. Lists are rendered on the server and passed in. */
export function MyRequestsTabs({ active, past }: { active: ReactNode; past: ReactNode }) {
  const [tab, setTab] = useState<Tab>("Active");
  return (
    <div className="flex flex-col gap-4">
      <ChoiceChips options={TABS} value={tab} onChange={setTab} label="Show requests" />
      <div>{tab === "Active" ? active : past}</div>
    </div>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useId, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { routes } from "@/config/site";
import { KNOWN_HOSPITALS } from "@/features/blood-requests/data/hospitals";
import { BLOOD_GROUPS, type BloodGroup } from "@/lib/blood/blood-groups";
import { compatibleDonorGroups } from "@/lib/blood/compatibility";
import { ALL_DISTRICTS } from "@/lib/geo/bangladesh";
import { cn } from "@/lib/cn";
import { displayGroup } from "./UrgentCard";

type Mode = "find" | "request" | "donate";

const TABS: Array<{ mode: Mode; label: string; icon: string }> = [
  { mode: "find", label: "Find blood", icon: "/home/tab-blood.svg" },
  { mode: "request", label: "Request blood", icon: "/home/tab-megaphone.svg" },
  { mode: "donate", label: "Become a donor", icon: "/home/tab-give.svg" },
];

const ACTION: Record<Mode, { label: string; groupLabel: string }> = {
  find: { label: "Show donors", groupLabel: "Blood group needed" },
  request: { label: "Post request", groupLabel: "Blood group needed" },
  donate: { label: "Register", groupLabel: "Your blood group" },
};

/** "B− (+ O−)": the patient's group plus the donor groups searched alongside it. */
function groupOptionLabel(group: BloodGroup, mode: Mode): string {
  if (mode === "donate") return displayGroup(group);
  const extra = compatibleDonorGroups(group).slice(1);
  if (extra.length === 0) return displayGroup(group);
  if (extra.length === BLOOD_GROUPS.length - 1) return `${displayGroup(group)} (+ all groups)`;
  return `${displayGroup(group)} (+ ${extra.map(displayGroup).join(", ")})`;
}

function SelectField({ label, icon, className, children, ...rest }: { label: string; icon: string; className?: string; children: ReactNode } & React.ComponentProps<"select">) {
  const id = useId();
  return (
    <div className={cn("flex flex-col gap-2.5", className)}>
      <label htmlFor={id} className="text-base font-semibold text-ink">
        {label}
      </label>
      <div className="relative">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={icon} alt="" width={24} height={24} className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2" />
        <select
          id={id}
          className="h-16 w-full appearance-none truncate rounded-[10px] border-2 border-line bg-white pr-11 pl-[52px] text-lg font-medium text-ink outline-none hover:border-[#cfd7dd] focus-visible:border-forest"
          {...rest}
        >
          {children}
        </select>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/home/field-down.svg" alt="" width={20} height={20} className="pointer-events-none absolute top-1/2 right-4 -translate-y-1/2" />
      </div>
    </div>
  );
}

/** White search panel under the hero: three tabs sharing one group / district / hospital form. */
export function HeroSearchPanel() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("find");
  const [group, setGroup] = useState<BloodGroup>("B-");
  const [district, setDistrict] = useState("Dhaka");
  const [hospital, setHospital] = useState("Dhaka Medical College Hospital");

  const hospitals = useMemo(() => KNOWN_HOSPITALS.filter((h) => h.district === district), [district]);

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams({ group, district });
    if (hospital && mode !== "donate") params.set("hospital", hospital);
    const target = mode === "find" ? routes.find : mode === "request" ? routes.request : routes.donate;
    router.push(`${target}?${params.toString()}`);
  };

  return (
    <div id="search" className="scroll-mt-28 rounded-2xl bg-white px-5 pb-6 shadow-[0_4px_8px_rgba(0,0,0,0.2)] sm:px-10 sm:pb-8">
      <div role="tablist" aria-label="What do you need?" className="flex">
        {TABS.map((tab) => {
          const active = tab.mode === mode;
          return (
            <button
              key={tab.mode}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setMode(tab.mode)}
              className={cn(
                "flex flex-1 items-center justify-center gap-3 py-5 text-sm sm:py-7 sm:text-lg",
                active ? "border-b-4 border-forest font-semibold text-forest" : "border-b-2 border-line font-medium text-ink hover:text-forest",
              )}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={tab.icon} alt="" width={24} height={24} className={cn("hidden sm:block", !active && "grayscale brightness-0")} />
              {tab.label}
            </button>
          );
        })}
      </div>

      <form onSubmit={submit} className="flex flex-col gap-5 py-6 sm:py-8 lg:flex-row lg:items-end">
        <SelectField label={ACTION[mode].groupLabel} icon="/home/field-blood.svg" className="lg:w-[280px]" value={group} onChange={(e) => setGroup(e.target.value as BloodGroup)}>
          {BLOOD_GROUPS.map((g) => (
            <option key={g} value={g}>
              {groupOptionLabel(g, mode)}
            </option>
          ))}
        </SelectField>
        <SelectField
          label="District"
          icon="/home/field-loc.svg"
          className="lg:w-[240px]"
          value={district}
          onChange={(e) => {
            setDistrict(e.target.value);
            setHospital("");
          }}
        >
          {ALL_DISTRICTS.map((d) => (
            <option key={d}>{d}</option>
          ))}
        </SelectField>
        {mode !== "donate" && (
          <SelectField label="Hospital (optional)" icon="/home/field-hosp.svg" className="lg:w-[400px]" value={hospital} onChange={(e) => setHospital(e.target.value)}>
            <option value="">Any hospital</option>
            {hospitals.map((h) => (
              <option key={h.name} value={h.name}>
                {h.name.replace(" Hospital", "")}
              </option>
            ))}
          </SelectField>
        )}
        <button type="submit" className="flex h-16 flex-1 items-center justify-center gap-3 rounded-[10px] bg-brand px-7 text-lg font-semibold text-white hover:bg-brand-strong">
          {ACTION[mode].label}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/home/arrow-right-white.svg" alt="" width={24} height={24} />
        </button>
      </form>

      <p className="flex items-start justify-center gap-2.5 text-center text-sm text-ink-muted sm:items-center sm:text-base">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/home/shield-green.svg" alt="" width={20} height={20} className="shrink-0" />
        Only donors who can give today · compatible groups included · numbers shared only when a donor says yes
      </p>
    </div>
  );
}

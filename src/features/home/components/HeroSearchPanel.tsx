"use client";

import { useRouter } from "next/navigation";
import { useMemo, useState, type FormEvent } from "react";
import { ArrowRight, Building2, Droplet, MapPin, Search } from "lucide-react";
import { routes } from "@/config/site";
import { KNOWN_HOSPITALS } from "@/features/blood-requests/data/hospitals";
import { BLOOD_GROUPS, type BloodGroup } from "@/lib/blood/blood-groups";
import { compatibleDonorGroups } from "@/lib/blood/compatibility";
import { ALL_DISTRICTS } from "@/lib/geo/bangladesh";

type Mode = "find" | "request" | "banks";

const TABS = [
  { id: "find" as const, label: "Find Donors", icon: Search },
  { id: "request" as const, label: "Post Request", icon: Droplet },
  { id: "banks" as const, label: "Blood Banks", icon: Building2 },
];

const BUTTON_LABELS: Record<Mode, string> = {
  find: "Show Donors",
  request: "Post Request",
  banks: "Find Blood Banks",
};

/** Overlapping 3-tab quick search card under the hero. */
export function HeroSearchPanel() {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>("find");
  const [group, setGroup] = useState<BloodGroup>("B-");
  const [district, setDistrict] = useState("Dhaka");
  const [hospital, setHospital] = useState("");
  const [includeCompatible, setIncludeCompatible] = useState(true);

  const hospitals = useMemo(
    () => KNOWN_HOSPITALS.filter((h) => h.district === district),
    [district],
  );

  const submit = (event: FormEvent) => {
    event.preventDefault();
    const params = new URLSearchParams();
    if (mode !== "banks") {
      params.set("group", group);
    }
    params.set("district", district);
    if (hospital && mode === "request") {
      params.set("hospital", hospital);
    }
    const target =
      mode === "find" ? routes.find : mode === "request" ? routes.request : routes.bloodBanks;
    router.push(`${target}?${params.toString()}`);
  };

  return (
    <div className="bg-white rounded-2xl shadow-lg border border-slate-200 overflow-hidden">
      {/* 3 Search Mode Tabs */}
      <div
        role="tablist"
        aria-label="Blood network quick search"
        className="grid min-w-0 grid-cols-3 border-b border-slate-200 bg-slate-50/70"
      >
        {TABS.map((tab) => {
          const Icon = tab.icon;
          const isActive = mode === tab.id;
          return (
            <button
              key={tab.id}
              role="tab"
              type="button"
              aria-selected={isActive}
              onClick={() => setMode(tab.id)}
              className={`flex min-w-0 min-h-11 flex-col items-center justify-center gap-0.5 px-1 py-2 text-[10px] leading-tight text-center sm:min-h-0 sm:flex-row sm:gap-2 sm:px-3 sm:py-3.5 sm:text-sm font-semibold transition-colors cursor-pointer border-b-2 ${
                isActive
                  ? "bg-white text-slate-950 border-[#A61B23]"
                  : "text-slate-600 hover:text-slate-900 border-transparent"
              }`}
            >
              <Icon className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Search Form Fields */}
      <form onSubmit={submit} className="p-3 sm:p-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3 sm:gap-4 items-end">
          {/* Field 1: Blood Group */}
          <div className="md:col-span-3">
            <label
              htmlFor="hero-blood-group"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Blood group needed
            </label>
            <div className="relative">
              <Droplet
                className="w-4 h-4 text-[#A61B23] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="hero-blood-group"
                value={group}
                onChange={(e) => setGroup(e.target.value as BloodGroup)}
                disabled={mode === "banks"}
                className="w-full pl-9 pr-3 min-h-10 py-2 text-[13px] sm:py-2.5 sm:text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A61B23]/25 focus:border-[#A61B23] disabled:bg-slate-50 disabled:text-slate-400"
              >
                {BLOOD_GROUPS.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Field 2: District */}
          <div className="md:col-span-3">
            <label
              htmlFor="hero-district"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              District
            </label>
            <div className="relative">
              <MapPin
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="hero-district"
                value={district}
                onChange={(e) => {
                  setDistrict(e.target.value);
                  setHospital("");
                }}
                className="w-full pl-9 pr-3 min-h-10 py-2 text-[13px] sm:py-2.5 sm:text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A61B23]/25 focus:border-[#A61B23]"
              >
                {ALL_DISTRICTS.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Field 3: Hospital (optional) */}
          <div className="md:col-span-3">
            <label
              htmlFor="hero-hospital"
              className="block text-xs font-semibold text-slate-700 mb-1.5"
            >
              Hospital (optional)
            </label>
            <div className="relative">
              <Building2
                className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <select
                id="hero-hospital"
                value={hospital}
                onChange={(e) => setHospital(e.target.value)}
                disabled={mode === "banks"}
                className="w-full pl-9 pr-3 min-h-10 py-2 text-[13px] sm:py-2.5 sm:text-sm font-medium text-slate-900 bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#A61B23]/25 focus:border-[#A61B23] disabled:bg-slate-50 disabled:text-slate-400"
              >
                <option value="">Any hospital in {district}</option>
                {hospitals.map((h) => (
                  <option key={h.name} value={h.name}>
                    {h.name}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Submit CTA */}
          <div className="md:col-span-3">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 min-h-10 py-2 px-5 bg-[#A61B23] hover:bg-[#8A141B] text-white text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#A61B23]"
            >
              <span>{BUTTON_LABELS[mode]}</span>
              <ArrowRight className="size-3.5 shrink-0 sm:size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Helper Note */}
        <div className="mt-3 pt-2 border-t border-slate-100 sm:mt-4 sm:pt-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-slate-600">
          <span>
            Every donor is phone-verified · Free, direct contact with zero brokers.
          </span>
          {mode === "find" && (
            <label className="inline-flex items-center gap-2 text-xs text-slate-600 cursor-pointer shrink-0">
              <input
                type="checkbox"
                checked={includeCompatible}
                onChange={(e) => setIncludeCompatible(e.target.checked)}
                className="rounded border-slate-300 text-[#A61B23] focus:ring-[#A61B23]"
              />
              <span>
                Include compatible ({compatibleDonorGroups(group).join(", ")})
              </span>
            </label>
          )}
        </div>
      </form>
    </div>
  );
}

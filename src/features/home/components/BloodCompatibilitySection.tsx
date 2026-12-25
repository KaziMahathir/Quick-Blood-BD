"use client";

import { useState } from "react";
import { ArrowLeft, ArrowRight, Check } from "lucide-react";
import { BLOOD_GROUPS, type BloodGroup } from "@/lib/blood/blood-groups";
import { compatibleDonorGroups } from "@/lib/blood/compatibility";

export function BloodCompatibilitySection() {
  const [selected, setSelected] = useState<BloodGroup>("AB-");

  const canDonateTo = BLOOD_GROUPS.filter((recipient) =>
    compatibleDonorGroups(recipient).includes(selected),
  );
  const canReceiveFrom = compatibleDonorGroups(selected);

  return (
    <section
      id="blood-matching"
      aria-labelledby="blood-matching-heading"
      className="bg-white py-14 sm:py-20 border-b border-slate-100"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-semibold tracking-wider uppercase text-[#A61B23]">
            Blood Matching
          </p>
          <h2
            id="blood-matching-heading"
            className="font-display mt-2 text-3xl sm:text-4xl font-semibold tracking-[-0.015em] text-slate-950"
          >
            Who can give blood to whom?
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left: Group Selector + Donate / Receive Cards */}
          <div className="lg:col-span-5 space-y-4">
            <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
              {BLOOD_GROUPS.map((group) => {
                const active = selected === group;
                return (
                  <button
                    key={group}
                    type="button"
                    onClick={() => setSelected(group)}
                    aria-pressed={active}
                    className={`py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer ${
                      active
                        ? "bg-[#E11D48] text-white shadow-md shadow-[#E11D48]/25"
                        : "bg-[#FDF2F4] text-[#B91130] hover:bg-[#FCE7EB]"
                    }`}
                  >
                    {group}
                  </button>
                );
              })}
            </div>

            {/* Can Donate To Card */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-1 rounded-lg bg-[#E11D48] text-white text-xs font-bold">
                  {selected}
                </span>
                <span className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1.5">
                  <span>can donate to</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#E11D48]" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {canDonateTo.map((group) => (
                  <span
                    key={`donate-${group}`}
                    className="px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold"
                  >
                    {group}
                  </span>
                ))}
              </div>
            </div>

            {/* Can Receive From Card */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-xs p-5">
              <div className="flex items-center gap-2.5">
                <span className="px-2 py-1 rounded-lg bg-[#E11D48] text-white text-xs font-bold">
                  {selected}
                </span>
                <span className="text-sm font-semibold text-slate-900 inline-flex items-center gap-1.5">
                  <span>can receive from</span>
                  <ArrowLeft className="w-3.5 h-3.5 text-[#E11D48]" aria-hidden="true" />
                </span>
              </div>

              <div className="mt-3.5 flex flex-wrap gap-2">
                {canReceiveFrom.map((group) => (
                  <span
                    key={`receive-${group}`}
                    className="px-3 py-1 rounded-lg bg-[#FDF2F4] text-[#B91130] text-xs font-bold"
                  >
                    {group}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Compatibility Matrix */}
          <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/80 shadow-xs p-4 sm:p-6 overflow-x-auto">
            <table className="w-full min-w-[440px] border-collapse text-center">
              <thead>
                <tr className="text-[11px] text-slate-500">
                  <th className="py-2 pr-2 text-left font-medium">
                    <span className="block text-[10px] text-slate-400">Donor →</span>
                    <span className="block text-[10px] text-slate-500">Recipient ↓</span>
                  </th>
                  {BLOOD_GROUPS.map((colGroup) => {
                    const isMatch = canDonateTo.includes(colGroup);
                    return (
                      <th
                        key={`col-${colGroup}`}
                        className={`py-2 px-1 font-bold ${
                          isMatch ? "text-emerald-600" : "text-slate-600"
                        }`}
                      >
                        {colGroup}
                      </th>
                    );
                  })}
                </tr>
              </thead>

              <tbody className="text-xs">
                {BLOOD_GROUPS.map((rowGroup) => {
                  const isSelectedRow = rowGroup === selected;
                  return (
                    <tr
                      key={`row-${rowGroup}`}
                      onClick={() => setSelected(rowGroup)}
                      className={`cursor-pointer transition-colors ${
                        isSelectedRow ? "bg-[#FDF2F4]/80" : "hover:bg-slate-50/70"
                      }`}
                    >
                      <td
                        className={`py-2 pr-3 text-left font-bold ${
                          isSelectedRow ? "text-[#E11D48]" : "text-slate-700"
                        }`}
                      >
                        {rowGroup}
                      </td>
                      {BLOOD_GROUPS.map((colGroup) => {
                        const compatible = compatibleDonorGroups(colGroup).includes(rowGroup);
                        return (
                          <td key={`${rowGroup}-${colGroup}`} className="py-1.5 px-1">
                            {compatible ? (
                              <span className="inline-flex items-center justify-center w-6 h-6 rounded-md bg-emerald-50 text-emerald-600">
                                <Check className="w-3.5 h-3.5" strokeWidth={2.5} aria-hidden="true" />
                              </span>
                            ) : (
                              <span className="inline-flex items-center justify-center w-6 h-6 text-slate-300">
                                –
                              </span>
                            )}
                          </td>
                        );
                      })}
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}

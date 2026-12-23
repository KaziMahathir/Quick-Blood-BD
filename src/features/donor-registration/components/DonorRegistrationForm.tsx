"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { HeartHandshake, Quote } from "lucide-react";
import { BLOOD_GROUPS as ALL_BLOOD_GROUPS } from "@/lib/blood/blood-groups";
import { ALL_DISTRICTS } from "@/lib/geo/bangladesh";
import { initialFormState } from "@/lib/forms/form-state";
import { registerDonorAction } from "../actions/register-donor.action";

export function DonorRegistrationForm({ donorCount, donations, activeRequestsCount }: {
  donorCount:number; donations:number; activeRequestsCount:number;
}) {
  const [state,action,pending] = useActionState(registerDonorAction, initialFormState);
  const registerError = state.status === 'error' ? Object.values(state.fieldErrors).join(' ') || state.message : '';
  const [name,setName] = useState('');
  const [phone,setPhone] = useState('');
  const [lastDonationDate,setLastDonationDate] = useState('');
  const [available,setAvailable] = useState(true);
  return (
    <section className="page-width page-start pb-16">
      <h1 className="page-title">Register as a Donor</h1>
      <p className="page-intro">60 seconds to join. Save lives for free.</p>
      <div className="page-gap grid items-start gap-8 lg:grid-cols-2">
        <div>
              <form action={action} className="space-y-3.5">
                <input
                  type="text" name="name" aria-label="Full name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Full name"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E11D48]/20 focus:border-[#E11D48]"
                />

                <div className="grid grid-cols-2 gap-3">
                  <select
                    aria-label="Blood group"
                    name="bloodGroup" defaultValue="O+"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#E11D48]/20 focus:border-[#E11D48]"
                  >
                    {ALL_BLOOD_GROUPS.map((g) => (
                      <option key={g} value={g}>
                        {g}
                      </option>
                    ))}
                  </select>

                  <select
                    aria-label="District" name="district" defaultValue="Dhaka"
                    className="w-full rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#E11D48]/20 focus:border-[#E11D48]"
                  >
                    {ALL_DISTRICTS.map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </div>

                <input
                  type="tel" name="phone" aria-label="Mobile number"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Phone number (e.g. 01712 345 678)"
                  className="w-full rounded-xl border border-slate-200 px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#E11D48]/20 focus:border-[#E11D48]"
                />

                <div>
                  <label htmlFor="lastDonation" className="block text-[11px] font-medium text-slate-500 mb-1">
                    Last donation date (optional)
                  </label>
                  <input
                    type="date" name="lastDonation" id="lastDonation"
                    value={lastDonationDate}
                    onChange={(e) => setLastDonationDate(e.target.value)}
                    className="w-full rounded-xl border border-slate-200 px-4 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 focus:ring-[#E11D48]/20 focus:border-[#E11D48]"
                  />
                </div>

                {registerError && (
                  <p className="text-xs font-medium text-[#B91130]" role="alert">
                    {registerError}
                  </p>
                )}

                <label className="flex items-center gap-2 text-xs text-slate-600">
                  <input type="checkbox" checked={available} onChange={e=>setAvailable(e.target.checked)} className="accent-[#E11D48]" />
                  Available for requests
                </label>
                <input type="hidden" name="available" value={String(available)} />
                <button
                  type="submit" disabled={pending}
                  className="w-full py-3 rounded-full bg-[#E11D48] hover:bg-[#BE123C] text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm"
                >
                  Register as a Donor
                </button>
              </form>

              <p className="mt-5 text-xs text-slate-500">
                Already have an account?{' '}
                <Link href="/dashboard" className="font-semibold text-[#B91130] hover:underline">Open dashboard</Link>
                <Link href="/my-requests" className="ml-3 font-semibold text-[#B91130] hover:underline">My requests</Link>
              </p>
        </div>

      {/* Right Crimson Testimonial & Stats Column */}
      <div className="rounded-2xl bg-gradient-to-br from-[#E11D48] via-[#BE123C] to-[#9F1239] text-white flex flex-col justify-between p-8 sm:p-12 lg:p-16">
        <div className="flex items-center gap-2 text-white/80">
          <HeartHandshake className="w-6 h-6" aria-hidden="true" />
        </div>

        <div className="my-12 max-w-md">
          <Quote className="w-8 h-8 text-white/40 mb-4" aria-hidden="true" />
          <blockquote className="font-display text-xl sm:text-2xl font-semibold leading-snug text-white">
            &ldquo;I found an O- donor for my mother within 10 minutes. This platform saved her
            life.&rdquo;
          </blockquote>
          <p className="mt-4 text-sm text-white/80">— Rahim, Dhaka</p>
        </div>

        <div className="pt-6 border-t border-white/20 grid grid-cols-3 gap-4">
          <div>
            <p className="font-display text-2xl font-bold tabular-nums">{donorCount}</p>
            <p className="text-xs text-white/75 mt-0.5">Real donors</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold tabular-nums">{donations}+</p>
            <p className="text-xs text-white/75 mt-0.5">Lives impacted</p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold tabular-nums">{activeRequestsCount}</p>
            <p className="text-xs text-white/75 mt-0.5">Active requests</p>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}

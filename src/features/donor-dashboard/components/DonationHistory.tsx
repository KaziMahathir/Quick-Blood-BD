import { Droplet } from "lucide-react";
import { formatDate } from "@/lib/format/date";
import type { Donation } from "../types";

export function DonationHistory({ donations, count }: { donations: Donation[]; count: number }) {
  return (
    <section aria-labelledby="history" className="min-w-0 rounded-[1.75rem] border border-white/90 bg-white/90 px-5 py-4 shadow-[0_8px_24px_rgba(15,23,42,0.05)] sm:px-6">
      <div className="flex min-h-11 items-center justify-between gap-2">
        <h2 id="history" className="text-base font-bold tracking-tight">Donation history</h2>
        <span className="rounded-full bg-rose-50 px-3 py-1 text-sm font-semibold text-[#B91130]">
          {count}<span className="sr-only"> total donations</span>
        </span>
      </div>
      {donations.length === 0 ? (
        <p className="border-t border-slate-200 py-4 text-sm text-slate-600">No donations recorded yet.</p>
      ) : (
        <ul>
          {donations.map((donation) => (
            <li key={donation.id} className="flex items-center gap-3 border-t border-slate-200 py-4">
              <Droplet size={18} className="shrink-0 text-[#B91130]" aria-hidden />
              <div className="min-w-0 wrap-anywhere">
                <p className="text-sm font-semibold">{donation.place}</p>
                <p className="mt-1 text-xs text-slate-600">{formatDate(donation.date)} · {donation.purpose}</p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

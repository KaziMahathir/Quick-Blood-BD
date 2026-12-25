import { Clock, MapPin, Navigation, Phone } from "lucide-react";
import { directionsUrl } from "../lib/directions-url";
import type { BloodBank } from "../types";

export function BloodBankCard({ bank }: { bank: BloodBank }) {
  const isLicensed = bank.kind === "licensed";
  return (
    <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 flex h-full flex-col justify-between gap-4 hover:border-slate-300 transition-colors">
      <div>
        <div className="flex items-start justify-between gap-3">
          <h3 className="font-display text-base font-bold text-slate-950 leading-snug">{bank.name}</h3>
          <span
            className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold shrink-0 ${
              isLicensed ? "bg-emerald-50 text-emerald-700" : "bg-slate-100 text-slate-700"
            }`}
          >
            {isLicensed ? "Licensed" : "Voluntary"}
          </span>
        </div>

        <p className="mt-2 flex items-start gap-1.5 text-xs text-slate-500 leading-relaxed">
          <MapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-slate-400" aria-hidden="true" />
          <span>{bank.address}</span>
        </p>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-slate-700">
          <Clock className="w-3.5 h-3.5 shrink-0 text-[#A61B23]" aria-hidden="true" />
          <span>{bank.hours}</span>
        </p>
      </div>

      <div className="flex gap-2 pt-2 border-t border-slate-100">
        {bank.phone ? (
          <a
            href={`tel:${bank.phone}`}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#0F172A] hover:bg-[#1E293B] text-white text-xs font-semibold transition-colors"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Call</span>
          </a>
        ) : (
          <button
            type="button"
            disabled
            title="Number will be added with the verified directory"
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-100 text-slate-400 text-xs font-semibold cursor-not-allowed"
          >
            <Phone className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Call</span>
          </button>
        )}

        {bank.placeholder ? (
          <button
            type="button"
            disabled
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-slate-200 text-slate-400 text-xs font-semibold cursor-not-allowed"
          >
            <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Directions</span>
          </button>
        ) : (
          <a
            href={directionsUrl(bank)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl border border-slate-200 hover:border-slate-400 text-slate-700 text-xs font-semibold transition-colors"
          >
            <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Directions</span>
          </a>
        )}
      </div>
    </div>
  );
}

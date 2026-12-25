"use client";

import { useState } from "react";
import { Plus, X } from "lucide-react";

const FAQ_ITEMS = [
  {
    id: "who-can-donate",
    q: "Who can donate blood?",
    a: "Generally, healthy people aged 18–60 weighing at least 50 kg can donate. You should wait at least 3 months (90 days) since your last donation and be free of recent illness or infection.",
  },
  {
    id: "how-quickly",
    q: "How quickly can I find a donor?",
    a: "You can search available donors by blood group and area immediately. When you post an urgent request, compatible donors nearby are highlighted right away so you can contact them directly.",
  },
  {
    id: "privacy-safe",
    q: "Is my personal information safe?",
    a: "Yes. Donor phone numbers are only shown when someone explicitly chooses to contact a donor, and donors can pause or hide their availability anytime with one tap.",
  },
  {
    id: "cost-anything",
    q: "Does it cost anything?",
    a: "Never. QuickBlood BD is 100% free and voluntary. Real donors never ask for money, travel fees, or advance bKash/Nagad payments—report anyone who does immediately.",
  },
  {
    id: "how-often",
    q: "How often can I donate?",
    a: "In Bangladesh, the safe medical interval for whole-blood donation is every 90 days (3 months). QuickBlood BD automatically tracks this cooldown so you are only matched when eligible.",
  },
  {
    id: "hospitals-join",
    q: "Can hospitals or organizations join?",
    a: "Yes. Licensed hospital blood banks, university blood clubs, and voluntary organizations across Bangladesh can list their verified contact details and hours in our Blood Banks directory.",
  },
];

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faq"
      aria-labelledby="faq-heading"
      className="bg-transparent relative py-16 sm:py-24"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Intro */}
          <div className="lg:col-span-5">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-[#FBF0F1] border border-[#F1D5D8] text-[#A61B23] text-xs font-semibold tracking-wide uppercase">
              FAQ
            </span>
            <h2
              id="faq-heading"
              className="font-display mt-3.5 text-2xl sm:text-4xl font-semibold tracking-[-0.015em] text-slate-950"
            >
              Questions, answered
            </h2>
            <p className="mt-2.5 text-[12px] sm:text-base text-slate-700 leading-relaxed max-w-sm">
              Everything you need to know about donating and finding blood safely in Bangladesh.
            </p>
          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={item.id} className="liquid-glass rounded-2xl overflow-hidden">
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50/50 transition-colors"
                  >
                    <span className="font-display text-[13px] sm:text-[15px] font-semibold text-slate-950">
                      {item.q}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen ? "bg-[#A61B23] text-white" : "bg-[#FBF0F1] text-[#A61B23]"
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100/80 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

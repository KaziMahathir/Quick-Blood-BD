import { useState } from 'react';
import { Plus, X } from 'lucide-react';
import type { Language } from '../data/copy';

interface FaqItem {
  id: string;
  qEn: string;
  aEn: string;
  qBn: string;
  aBn: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'who-can-donate',
    qEn: 'Who can donate blood?',
    aEn: 'QuickBlood BD checks your donation history and eligibility answers. The blood bank confirms whether you can donate after screening.',
    qBn: 'কারা রক্ত দান করতে পারবেন?',
    aBn: 'QuickBlood BD আপনার রক্তদানের ইতিহাস ও যোগ্যতার তথ্য যাচাই করে। রক্তব্যাংক পরীক্ষার পর চূড়ান্ত সিদ্ধান্ত নেয়।',
  },
  {
    id: 'how-quickly',
    qEn: 'How quickly can I find a donor?',
    aEn: 'You can search available donors by blood group and area immediately. When you post an urgent request, compatible donors nearby are highlighted right away so you can contact them directly.',
    qBn: 'কত দ্রুত রক্তদাতা পাওয়া যায়?',
    aBn: 'আপনি সাথে সাথেই রক্তের গ্রুপ ও এলাকা অনুযায়ী সক্রিয় ডোনার খুঁজতে পারবেন। জরুরি অনুরোধ পোস্ট করলে কাছাকাছি সমঞ্জস্যপূর্ণ ডোনারদের সাথে সরাসরি যোগাযোগ করা যায়।',
  },
  {
    id: 'privacy-safe',
    qEn: 'Is my personal information safe?',
    aEn: 'Yes. Donor phone numbers are only shown when someone explicitly chooses to contact a donor, and donors can pause or hide their availability anytime with one tap.',
    qBn: 'আমার ব্যক্তিগত তথ্য কি নিরাপদ?',
    aBn: 'হ্যাঁ। ডোনারদের ফোন নম্বর শুধুমাত্র প্রয়োজনীয় যোগাযোগের সময়ই দেখানো হয় এবং ডোনাররা চাইলে যেকোনো সময় এক ক্লিকে নিজেদের প্রোফাইল বিরতি দিয়ে লুকিয়ে রাখতে পারেন।',
  },
  {
    id: 'cost-anything',
    qEn: 'Does it cost anything?',
    aEn: 'Never. QuickBlood BD is 100% free and voluntary. Real donors never ask for money, travel fees, or advance bKash/Nagad payments—report anyone who does immediately.',
    qBn: 'এর জন্য কি কোনো টাকা লাগে?',
    aBn: 'একদমই না। QuickBlood BD সম্পূর্ণ বিনামূল্যে স্বেচ্ছাসেবী প্ল্যাটফর্ম। প্রকৃত ডোনার কখনোই টাকা বা অগ্রিম বিকাশ/নগদ পেমেন্ট চান না—কেউ চাইলে সাথে সাথেই রিপোর্ট করুন।',
  },
  {
    id: 'how-often',
    qEn: 'How often can I donate?',
    aEn: 'QuickBlood BD waits 120 days after your last whole-blood donation before including you in search results again.',
    qBn: 'কতদিন পরপর রক্ত দান করা যায়?',
    aBn: 'শেষ রক্তদানের ১২০ দিন পর QuickBlood BD আপনাকে আবার অনুসন্ধানের ফলাফলে দেখায়।',
  },
  {
    id: 'hospitals-join',
    qEn: 'Can hospitals or organizations join?',
    aEn: 'Yes. Licensed hospital blood banks, university blood clubs, and voluntary organizations across Bangladesh can list their verified contact details and hours in our Blood Banks directory.',
    qBn: 'হাসপাতাল বা সংগঠন কি যুক্ত হতে পারবে?',
    aBn: 'হ্যাঁ। বাংলাদেশের যেকোনো লাইসেন্সপ্রাপ্ত ব্লাড ব্যাংক, বিশ্ববিদ্যালয় ব্লাড ক্লাব বা স্বেচ্ছাসেবী সংগঠন আমাদের ব্লাড ব্যাংক ডিরেক্টরিতে যুক্ত হতে পারবে।',
  },
];

interface FaqSectionProps {
  language: Language;
}

export function FaqSection({ language }: FaqSectionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const isBn = language === 'bn';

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
            <h2
              id="faq-heading"
              className="font-display text-[clamp(1.3rem,6vw,2.25rem)] font-semibold tracking-[-0.015em] text-slate-950"
            >
              {isBn ? 'প্রশ্ন আছে? আমরা সাহায্য করি' : 'Questions? We can help'}
            </h2>

          </div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={item.id}
                  className="liquid-glass rounded-2xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenIndex(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                    className="w-full px-5 py-4 flex items-center justify-between gap-4 text-left cursor-pointer hover:bg-slate-50/50 transition-colors"
                  >
                    <span className="font-display text-[13px] sm:text-[15px] font-semibold text-slate-950">
                      {isBn ? item.qBn : item.qEn}
                    </span>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                        isOpen
                          ? 'bg-[#A61B23] text-white'
                          : 'bg-[#FBF0F1] text-[#A61B23]'
                      }`}
                      aria-hidden="true"
                    >
                      {isOpen ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                    </span>
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-0.5 text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {isBn ? item.aBn : item.aEn}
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



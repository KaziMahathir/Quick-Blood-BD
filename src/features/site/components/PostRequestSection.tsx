import { createRequestAction } from '@/features/blood-requests/actions/create-request.action';
import { useState, type FormEvent } from 'react';
import { Check, ChevronRight, Minus, Plus } from 'lucide-react';
import type { BloodGroup, NeedByOption } from '../types/blood';
import { getCompatibleDonorGroups } from '../utils/bloodLogic';
import type { Language } from '../data/copy';

const REQUEST_BLOOD_GROUPS: BloodGroup[] = [
  'A+',
  'A-',
  'B+',
  'B-',
  'AB+',
  'AB-',
  'O+',
  'O-',
];

const NEEDED_BY_PILLS = [
  { id: '3h', label: 'Within 3 hours', labelBn: '৩ ঘণ্টার মধ্যে', mapped: 'Today (Urgent)' as NeedByOption },
  { id: 'today', label: 'Today', labelBn: 'আজকে', mapped: 'Today (Urgent)' as NeedByOption },
  { id: 'tomorrow8am', label: 'By 8 AM tomorrow', labelBn: 'আগামীকাল সকাল ৮টা', mapped: 'Within 24 hours' as NeedByOption },
] as const;

interface PostRequestSectionProps {
  language: Language;
  initialGroup?: BloodGroup;
  onOpenDonorModal: () => void;
}

export function PostRequestSection({
  language,
  initialGroup,
  onOpenDonorModal,
}: PostRequestSectionProps) {
  const [bloodGroup, setBloodGroup] = useState<BloodGroup>(initialGroup ?? 'B-');
  const [bags, setBags] = useState<number>(2);
  const [hospital, setHospital] = useState<string>('Dhaka Medical College Hospital');
  const [neededById, setNeededById] = useState<(typeof NEEDED_BY_PILLS)[number]['id']>('tomorrow8am');
  const [phone, setPhone] = useState<string>('');
  const [notesOpen, setNotesOpen] = useState<boolean>(false);
  const [notes, setNotes] = useState<string>('');
  const [errorMsg, setErrorMsg] = useState<string>('');
  const [pending, setPending] = useState<boolean>(false);

  const isBn = language === 'bn';
  const activeNeedPill = NEEDED_BY_PILLS.find((p) => p.id === neededById) ?? NEEDED_BY_PILLS[2];
  const compatibleGroups = getCompatibleDonorGroups(bloodGroup);
  const compatibleText =
    compatibleGroups.length > 1
      ? `${compatibleGroups.slice(0, -1).join(', ')} and ${compatibleGroups[compatibleGroups.length - 1]}`
      : compatibleGroups[0];

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setPending(false);

    if (!hospital.trim()) {
      setErrorMsg(isBn ? 'অনুগ্রহ করে হাসপাতালের নাম লিখুন।' : 'Please enter the hospital name.');
      return;
    }
    if (phone.trim().length < 6) {
      setErrorMsg(isBn ? 'সঠিক মোবাইল নম্বর দিন।' : 'Please enter a valid contact phone number.');
      return;
    }

    const data = new FormData();
    Object.entries({bloodGroup, units: String(bags), hospital, urgency: activeNeedPill.label, phone, details: notes}).forEach(([key,value]) => data.set(key,value));
    setPending(true);
    try {
      const result = await createRequestAction({status:'idle'}, data);
      if (result.status === 'error') setErrorMsg(Object.values(result.fieldErrors)[0] ?? result.message ?? 'Invalid request');
    } catch {
      setErrorMsg('Could not post request. Please try again.');
    } finally {
      setPending(false);
    }
  };

  return (
    <section
      id="post-request"
      aria-labelledby="post-request-heading"
      className="bg-white page-start pb-10 sm:pb-14 min-h-[75vh]"
    >
      <div className="page-width">
        <div>
          <h1 id="post-request-heading" className="page-title">
            {isBn ? 'রক্তের অনুরোধ পোস্ট করুন' : 'Post a blood request'}
          </h1>
          <p className="page-intro">
            {isBn
              ? 'নিচের তথ্য দিন। অনুরোধ করার সাথে সাথেই কাছাকাছি ডোনারদের কাছে বার্তা পৌঁছে যাবে।'
              : 'Share the details below. We alert compatible donors nearby the moment you request.'}
          </p>
        </div>

        <div className="page-gap grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Request Form Card */}
          <form
            onSubmit={handleSubmit}
            className="lg:col-span-7 bg-white rounded-2xl border border-slate-200/90 shadow-sm p-6 sm:p-7 space-y-6"
          >
            {/* 1. Blood group */}
            <div>
              <label className="block text-xs font-semibold text-slate-800 mb-2.5">
                {isBn ? '১. রক্তের গ্রুপ' : '1. Blood group'}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {REQUEST_BLOOD_GROUPS.map((group) => {
                  const selected = bloodGroup === group;
                  return (
                    <button
                      key={group}
                      type="button"
                      onClick={() => {
                        setBloodGroup(group);
                        setPending(false);
                      }}
                      aria-pressed={selected}
                      className={`relative py-2.5 px-3 rounded-lg border text-sm font-semibold transition-colors cursor-pointer ${
                        selected
                          ? 'bg-[#FDF2F4] border-[#B91130] text-[#B91130]'
                          : 'bg-white border-slate-200 text-slate-900 hover:border-slate-300'
                      }`}
                    >
                      <span>{group}</span>
                      {selected && (
                        <Check
                          className="w-3.5 h-3.5 text-[#B91130] absolute top-1.5 right-1.5"
                          strokeWidth={2.5}
                          aria-hidden="true"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Bags needed & 3. Hospital */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-end">
              <div className="sm:col-span-5">
                <label className="block text-xs font-semibold text-slate-800 mb-2">
                  {isBn ? '২. ব্যাগ প্রয়োজন' : '2. Bags needed'}
                </label>
                <div className="flex items-center justify-between border border-slate-200 rounded-xl px-2.5 py-2 bg-white">
                  <button
                    type="button"
                    onClick={() => setBags((b) => Math.max(1, b - 1))}
                    aria-label="Decrease bags"
                    className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="text-sm font-bold text-slate-950 tabular-nums">{bags}</span>
                  <button
                    type="button"
                    onClick={() => setBags((b) => Math.min(10, b + 1))}
                    aria-label="Increase bags"
                    className="w-7 h-7 rounded-full bg-slate-100 hover:bg-slate-200 flex items-center justify-center text-slate-700 transition-colors cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="sm:col-span-7">
                <label
                  htmlFor="post-req-hospital"
                  className="block text-xs font-semibold text-slate-800 mb-2"
                >
                  {isBn ? '৩. হাসপাতাল' : '3. Hospital'}
                </label>
                <input
                  id="post-req-hospital"
                  type="text"
                  value={hospital}
                  onChange={(e) => {
                    setHospital(e.target.value);
                    setPending(false);
                  }}
                  placeholder="Dhaka Medical College Hospital"
                  className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B91130]/20 focus:border-[#B91130]"
                />
              </div>
            </div>

            {/* 4. Needed by */}
            <div>
              <span className="block text-xs font-semibold text-slate-800 mb-2.5">
                {isBn ? '৪. কখন প্রয়োজন' : '4. Needed by'}
              </span>
              <div className="flex flex-wrap gap-2">
                {NEEDED_BY_PILLS.map((pill) => {
                  const active = neededById === pill.id;
                  return (
                    <button
                      key={pill.id}
                      type="button"
                      onClick={() => setNeededById(pill.id)}
                      aria-pressed={active}
                      className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'bg-[#FDF2F4] text-[#B91130]'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200/80'
                      }`}
                    >
                      {isBn ? pill.labelBn : pill.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Contact */}
            <div>
              <label
                htmlFor="post-req-phone"
                className="block text-xs font-semibold text-slate-800 mb-2"
              >
                {isBn ? '৫. যোগাযোগের নম্বর' : '5. Contact'}
              </label>
              <input
                id="post-req-phone"
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  setPending(false);
                }}
                placeholder="01712 345 678"
                className="w-full border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B91130]/20 focus:border-[#B91130]"
              />
            </div>

            {/* Collapsible Notes (optional) */}
            <div className="border border-slate-200 rounded-xl overflow-hidden">
              <button
                type="button"
                onClick={() => setNotesOpen((prev) => !prev)}
                aria-expanded={notesOpen}
                className="w-full px-3.5 py-3 flex items-center gap-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <ChevronRight
                  className={`w-3.5 h-3.5 text-slate-600 transition-transform ${
                    notesOpen ? 'rotate-90' : ''
                  }`}
                />
                <span>{isBn ? 'নোট (ঐচ্ছিক)' : 'Notes (optional)'}</span>
              </button>
              {notesOpen && (
                <div className="px-3.5 pb-3.5">
                  <textarea
                    rows={2}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      isBn
                        ? 'ওয়ার্ড নম্বর, রোগীর অবস্থা বা অতিরিক্ত তথ্য...'
                        : 'Ward number, patient condition, or gate instructions...'
                    }
                    className="w-full border border-slate-200 rounded-lg px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#B91130]/20 focus:border-[#B91130]"
                  />
                </div>
              )}
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-[#B91130]" role="alert">
                {errorMsg}
              </p>
            )}


            <button
              type="submit" disabled={pending}
              className="w-full py-3.5 rounded-lg bg-[#B91130] hover:bg-[#9E0E29] text-white text-sm font-semibold transition-colors cursor-pointer shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B91130]"
            >
              {isBn ? 'অনুরোধ পাঠান' : 'Request'}
            </button>
          </form>

          {/* Right: Live Donor Preview Card + Safety Notice */}
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[11px] font-semibold tracking-[0.08em] uppercase text-[#881337]">
              {isBn ? 'প্রিভিউ: ডোনাররা যা দেখবেন' : 'PREVIEW: WHAT DONORS SEE'}
            </p>

            <div className="bg-white rounded-2xl border border-slate-200/90 shadow-sm p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#FDF2F4] text-[#B91130] text-xs font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#B91130]" aria-hidden="true" />
                  <span>{isBn ? activeNeedPill.labelBn : activeNeedPill.label}</span>
                </span>
                <span className="text-xs text-slate-400">{isBn ? 'এইমাত্র' : 'Just now'}</span>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-xl font-bold text-[#B91130] leading-none pt-0.5 shrink-0 tabular-nums">
                  {bloodGroup}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-bold text-slate-950 whitespace-normal [overflow-wrap:anywhere]">
                    {bags} {bags === 1 ? (isBn ? 'ব্যাগ' : 'bag') : isBn ? 'ব্যাগ' : 'bags'} ·{' '}
                    {hospital.trim() || 'Dhaka Medical College Hospital'}
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">Dhaka</p>
                </div>
              </div>

              <p className="text-xs text-slate-500">
                {isBn
                  ? `১৫ কিমি এর মধ্যে ${compatibleText} খোঁজা হচ্ছে`
                  : `Searching ${compatibleText} within 15 km`}
              </p>

              <button
                type="button"
                onClick={onOpenDonorModal}
                className="w-full py-3 rounded-lg bg-[#B91130] hover:bg-[#9E0E29] text-white text-sm font-semibold transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#B91130]"
              >
                {isBn ? 'আমি রক্ত দিতে পারব' : 'I can donate'}
              </button>
            </div>

            <div className="bg-[#FDF2F4] border border-[#F5D6DC] rounded-xl p-4 text-xs sm:text-[13px] leading-relaxed text-slate-700">
              {isBn
                ? 'কখনোই কোনো ডোনারকে অগ্রিম টাকা পাঠাবেন না। প্রকৃত স্বেচ্ছাসেবী ডোনাররা টাকা চান না।'
                : "Never send money to a donor in advance. Real donors don't ask for it."}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

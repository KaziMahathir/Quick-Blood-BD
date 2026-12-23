import { useState } from 'react';
import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Megaphone,
  UserPlus,
} from 'lucide-react';
import { HOMEPAGE_COPY, type Language } from '../data/copy';
const eligibilityImg = '/images/quick_task_eligibility_1797454904798.jpg';
const urgentRequestImg = '/images/quick_task_urgent_request_1797454907296.jpg';
const bloodBankImg = '/images/quick_task_blood_bank_1797454907864.jpg';
const becomeDonorImg = '/images/quick_task_become_donor_1797454907948.jpg';
const reportScamImg = '/images/quick_task_report_scam_1797454906810.jpg';

interface QuickActionsSectionProps {
  language: Language;
  onCheckEligibility: () => void;
  onPostRequest: () => void;
  onViewBloodBanks: () => void;
  onJoinDonors: () => void;
  onReportScam: () => void;
}

const CARD_IMAGES = {
  'can-i-donate': { src: eligibilityImg, position: 'object-[50%_22%]' },
  'post-request': { src: urgentRequestImg, position: 'object-[50%_20%]' },
  'blood-banks': { src: bloodBankImg, position: 'object-center' },
  'join-donors': { src: becomeDonorImg, position: 'object-[50%_55%]' },
  'report-scam': { src: reportScamImg, position: 'object-[50%_22%]' },
} as const;

export function QuickActionsSection({
  language,
  onCheckEligibility,
  onPostRequest,
  onViewBloodBanks,
  onJoinDonors,
  onReportScam,
}: QuickActionsSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const t = HOMEPAGE_COPY[language].quickActions;

  const handlers = {
    'can-i-donate': onCheckEligibility,
    'post-request': onPostRequest,
    'blood-banks': onViewBloodBanks,
    'join-donors': onJoinDonors,
    'report-scam': onReportScam,
  };

  const icons = {
    'can-i-donate': CheckCircle2,
    'post-request': Megaphone,
    'blood-banks': Building2,
    'join-donors': UserPlus,
    'report-scam': AlertTriangle,
  };

  return (
    <section aria-labelledby="start-here-heading" className="bg-white py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2
          id="start-here-heading"
          className="text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-slate-950 mb-7"
        >
          {t.heading}
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {t.cards.map((card) => {
            const Icon = icons[card.id];
            const imageMeta = CARD_IMAGES[card.id];
            const isFailed = Boolean(failedImages[card.id]);

            return (
              <button
                key={card.id}
                type="button"
                onClick={handlers[card.id]}
                className="group text-left bg-[#FAF8F6] hover:bg-white rounded-[18px] shadow-[0_8px_24px_-12px_rgba(15,23,42,0.16)] hover:shadow-[0_14px_30px_-12px_rgba(15,23,42,0.24)] border border-slate-200/75 overflow-hidden flex flex-col transition-all duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#B41527]"
              >
                {/* Top Editorial Photograph */}
                <div className="relative h-[136px] w-full overflow-hidden bg-slate-200 shrink-0">
                  {!isFailed ? (
                    <img
                      src={imageMeta.src}
                      alt={card.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [card.id]: true }))
                      }
                      className={`w-full h-full object-cover ${imageMeta.position} transition-transform duration-300 group-hover:scale-[1.03]`}
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
                      <Icon className="w-8 h-8 text-slate-400" aria-hidden="true" />
                    </div>
                  )}
                </div>

                {/* Curved Crimson Cap + Card Body */}
                <div className="-mt-3.5 relative z-10 flex-1 flex flex-col rounded-t-[16px] bg-[#B41527] pt-[4px]">
                  <div className="flex-1 flex flex-col rounded-t-[13px] bg-[#FAF8F6] group-hover:bg-white px-4 pb-5 pt-0 transition-colors">
                    {/* Floating Crimson Icon Tile */}
                    <div className="-mt-[25px] mb-3.5 w-11 h-11 rounded-[11px] bg-[#B41527] text-white flex items-center justify-center shadow-[0_4px_12px_rgba(180,21,39,0.28)]">
                      <Icon className="w-[20px] h-[20px]" strokeWidth={1.9} aria-hidden="true" />
                    </div>

                    <h3 className="text-[15px] font-semibold text-slate-950 tracking-[-0.01em] leading-snug">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-[12.5px] text-slate-500 leading-relaxed flex-1">
                      {card.subtitle}
                    </p>

                    <span className="mt-5 inline-flex items-center gap-1 self-start text-[12.5px] font-semibold text-slate-900 group-hover:text-[#B41527] border-b border-slate-900 group-hover:border-[#B41527] pb-0.5 transition-colors whitespace-nowrap">
                      <span>{card.linkLabel}</span>
                      <ArrowUpRight
                        className="w-3.5 h-3.5 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </span>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

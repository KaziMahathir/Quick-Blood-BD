import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Megaphone,
  UserPlus,
} from "lucide-react";
import { routes } from "@/config/site";

const TASKS = [
  {
    id: "can-i-donate",
    href: routes.eligibility,
    image: "/images/quick_task_eligibility_1797454904798.jpg",
    position: "object-[50%_22%]",
    imageAlt: "Doctor smiling with a volunteer blood donor",
    icon: CheckCircle2,
    title: "Can I donate today?",
    subtitle: "Check weight, age, and last-donation interval in 30 seconds.",
    linkLabel: "Check eligibility",
  },
  {
    id: "post-request",
    href: routes.request,
    image: "/images/quick_task_urgent_request_1797454907296.jpg",
    position: "object-[50%_20%]",
    imageAlt: "Family waiting at a hospital corridor",
    icon: Megaphone,
    title: "Post urgent request",
    subtitle: "Share hospital, ward, and bags needed with nearby donors.",
    linkLabel: "Post request",
  },
  {
    id: "blood-banks",
    href: routes.bloodBanks,
    image: "/images/quick_task_blood_bank_1797454907864.jpg",
    position: "object-center",
    imageAlt: "Licensed blood bank laboratory",
    icon: Building2,
    title: "24/7 Blood banks",
    subtitle: "Verified addresses, direct numbers, and operating hours.",
    linkLabel: "View directory",
  },
  {
    id: "join-donors",
    href: routes.donate,
    image: "/images/quick_task_become_donor_1797454907948.jpg",
    position: "object-[50%_55%]",
    imageAlt: "Young Bangladeshi volunteer smiling",
    icon: UserPlus,
    title: "Become a donor",
    subtitle: "Join 1,200+ volunteers. Pause your availability any time.",
    linkLabel: "Register now",
  },
  {
    id: "report-scam",
    href: routes.contact,
    image: "/images/quick_task_report_scam_1797454906810.jpg",
    position: "object-[50%_22%]",
    imageAlt: "Safety shield and community trust",
    icon: AlertTriangle,
    title: "Report misuse",
    subtitle: "Zero broker tolerance. Flag anyone asking for money.",
    linkLabel: "Report now",
  },
];

export function QuickTasks() {
  return (
    <section aria-labelledby="start-here-heading" className="bg-white py-14 sm:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <h2
          id="start-here-heading"
          className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] text-slate-950 mb-7"
        >
          Start here
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {TASKS.map((card) => {
            const Icon = card.icon;
            return (
              <Link
                key={card.id}
                href={card.href}
                className="group text-left bg-[#FAF8F6] hover:bg-white rounded-[18px] shadow-[0_8px_24px_-12px_rgba(15,23,42,0.16)] hover:shadow-[0_14px_30px_-12px_rgba(15,23,42,0.24)] border border-slate-200/75 overflow-hidden flex flex-col transition-all duration-200"
              >
                {/* Top Editorial Photograph */}
                <div className="relative h-[136px] w-full overflow-hidden bg-slate-200 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={card.image}
                    alt={card.imageAlt}
                    className={`w-full h-full object-cover ${card.position} transition-transform duration-300 group-hover:scale-[1.03]`}
                  />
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
              </Link>
            );
          })}
        </div>
      </div>
    </section>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useTransition } from "react";
import { setLocale } from "@/i18n/set-locale.action";
import type { Locale } from "@/i18n/locale";
import { cn } from "@/lib/cn";

const OPTIONS: Array<{ value: Locale; label: string; short: string }> = [
  { value: "en", label: "English", short: "EN" },
  { value: "bn", label: "বাংলা", short: "বাংলা" },
];

function useLocaleSwitch(locale: Locale) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const choose = (next: Locale) => {
    if (next === locale) return;
    startTransition(async () => {
      await setLocale(next);
      router.refresh();
    });
  };
  return { pending, choose };
}

/** Header switch: "EN · বাংলা", the active language in ink, the other muted. */
export function LanguageToggle({ locale, label }: { locale: Locale; label: string }) {
  const { pending, choose } = useLocaleSwitch(locale);
  return (
    <div role="group" aria-label={label} className={cn("flex items-center text-sm font-medium text-ink-muted", pending && "opacity-70")}>
      {OPTIONS.map((option, index) => (
        <span key={option.value} className="flex items-center">
          {index > 0 && <span aria-hidden="true">&nbsp;·&nbsp;</span>}
          <button
            type="button"
            lang={option.value}
            aria-pressed={option.value === locale}
            onClick={() => choose(option.value)}
            className={cn("hover:text-ink", option.value === locale && "text-ink")}
          >
            {option.short}
          </button>
        </span>
      ))}
    </div>
  );
}

/** Footer switch: stacked pills, active one filled ink. */
export function LanguagePills({ locale, label }: { locale: Locale; label: string }) {
  const { pending, choose } = useLocaleSwitch(locale);
  return (
    <div role="group" aria-label={label} className={cn("flex flex-col items-start gap-4", pending && "opacity-70")}>
      {OPTIONS.map((option) => {
        const active = option.value === locale;
        return (
          <button
            key={option.value}
            type="button"
            lang={option.value}
            aria-pressed={active}
            onClick={() => choose(option.value)}
            className={cn(
              "flex h-10 items-center rounded-[20px] px-4 text-sm font-semibold",
              active ? "bg-ink text-white" : "border border-[#d5dce2] bg-white text-ink hover:border-ink",
            )}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
}

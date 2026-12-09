import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { routes } from "@/config/site";
import type { PublicBloodRequest } from "@/features/blood-requests/types";
import { UrgentCard } from "./UrgentCard";

export function ClosingCta({ urgent }: { urgent: PublicBloodRequest[] }) {
  return (
    <section aria-labelledby="closing" className="bg-white">
      <Container className="py-16 lg:py-24">
        <div className="flex items-center gap-6 overflow-hidden rounded-3xl bg-blush px-6 py-12 sm:px-10 lg:h-[440px] lg:py-0 lg:pl-20">
          <div className="flex flex-col items-start gap-6 lg:w-[480px] lg:shrink-0 xl:w-[560px]">
            <h2 id="closing" className="font-display text-[44px] leading-[52px] font-semibold tracking-[-0.02em] text-ink lg:text-[56px] lg:leading-[70px]">
              It&apos;s <span className="text-brand">in you</span> too.
            </h2>
            <p className="max-w-[520px] text-lg leading-7 text-ink-muted">
              One donation can help up to three patients. Register once, and we&apos;ll only ask when you can give and someone near you needs your group.
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <Link href={routes.donate} className="flex h-12 items-center justify-center rounded-sm bg-brand px-6 text-base font-semibold text-white hover:bg-brand-strong">
                Become a donor
              </Link>
              <Link href={routes.eligibility} className="flex h-12 items-center text-base font-semibold text-ink hover:text-brand">
                Can I donate today?&nbsp;&nbsp;→
              </Link>
            </div>
          </div>
          {/* Product preview: the urgent card, inset from the right and cropped by the bottom of the pink card. */}
          <div className="relative hidden h-full flex-1 self-stretch lg:block">
            <UrgentCard requests={urgent} tone="solid" className="absolute top-16 right-0 w-[360px] xl:right-[128px] xl:w-[400px]" />
          </div>
        </div>
      </Container>
    </section>
  );
}

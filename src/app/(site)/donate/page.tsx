import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Icon } from "@/components/ui/Icon";
import { DonorRegistrationForm } from "@/features/donor-registration/components/DonorRegistrationForm";

export const metadata: Metadata = { title: "Become a donor" };

const PROMISES = [
  "Your number stays private",
  "Only verified requests for your group",
  "Alerts pause until you're eligible again",
  "Turn availability off any time",
] as const;

export default function DonatePage() {
  return (
    <section className="bg-[linear-gradient(180deg,var(--color-blush)_0%,var(--color-surface)_60%)]">
      <Container className="grid items-start gap-8 pt-6 pb-10 sm:pt-14 sm:pb-[72px] lg:grid-cols-2">
        <div className="flex flex-col gap-3.5">
          <p className="type-eyebrow">Become a donor · 2 minutes · free</p>
          <h1 className="type-hero">
            Give when you can. <span className="text-brand">We&apos;ll only ask when it fits.</span>
          </h1>
          <ul className="mt-2 flex flex-col gap-2.5">
            {PROMISES.map((promise) => (
              <li key={promise} className="flex items-center gap-2.5">
                <Icon name="check" className="text-success" />
                {promise}
              </li>
            ))}
          </ul>
        </div>
        <DonorRegistrationForm />
      </Container>
    </section>
  );
}

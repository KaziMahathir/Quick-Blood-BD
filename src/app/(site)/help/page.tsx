import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { LinkCard } from "@/components/shared/LinkCard";
import { ButtonLink } from "@/components/ui/Button";
import { TintCard } from "@/components/ui/Card";
import { routes } from "@/config/site";
import { FaqAccordion } from "@/features/help/components/FaqAccordion";
import { FAQS, FRAUD_RULES } from "@/features/help/data/help-content";

export const metadata: Metadata = { title: "Help & trust — FAQ and fraud safety" };

export default function HelpPage() {
  return (
    <>
      <PageHeader title="Help & trust" description="Answers, safety rules and where to get blood when donors can't help." />
      <Container className="grid items-start gap-8 pb-10 sm:pb-[72px] lg:grid-cols-[minmax(0,1fr)_400px]">
        <section aria-labelledby="faq" className="flex flex-col gap-2.5">
          <h2 id="faq" className="type-h3 mb-1.5">
            Frequently asked
          </h2>
          <FaqAccordion faqs={FAQS} />
        </section>
        <div className="flex flex-col gap-4">
          <TintCard className="flex flex-col gap-3 sm:p-7">
            <p className="type-eyebrow">Fraud safety</p>
            <p className="type-h3">4 rules that stop almost every scam</p>
            <ol className="type-small flex flex-col gap-2.5 font-normal">
              {FRAUD_RULES.map((rule, i) => (
                <li key={rule}>
                  {i + 1}. {rule}
                </li>
              ))}
            </ol>
            <ButtonLink href={routes.contact} className="h-12">
              Report a suspicious caller
            </ButtonLink>
          </TintCard>
          <LinkCard href={routes.bloodBanks} title="Blood bank directory" caption="Licensed banks and voluntary groups by district" />
          <LinkCard href={routes.contact} title="Contact us" caption="We reply within a few hours" />
        </div>
      </Container>
    </>
  );
}

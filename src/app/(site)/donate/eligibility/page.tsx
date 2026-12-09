import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { routes } from "@/config/site";
import { EligibilityQuiz } from "@/features/eligibility/components/EligibilityQuiz";

export const metadata: Metadata = { title: "Can I donate today?" };

export default function EligibilityPage() {
  return (
    <>
      <PageHeader
        back={{ href: routes.donate, label: "Back to registration" }}
        eyebrow="Step 2 of 2 · 6 quick questions"
        title="Can I donate today?"
        description="Your answers stay private. The blood bank does the final check before you give."
      />
      <Container className="pb-10 sm:pb-[72px]">
        <EligibilityQuiz />
      </Container>
    </>
  );
}

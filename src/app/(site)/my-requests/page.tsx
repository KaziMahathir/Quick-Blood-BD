import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { ButtonLink } from "@/components/ui/Button";
import { TintCard } from "@/components/ui/Card";
import { routes } from "@/config/site";
import { MyRequestsTabs } from "@/features/blood-requests/components/MyRequestsTabs";
import { RequestCard } from "@/features/blood-requests/components/RequestCard";
import { listRequestsByOwner } from "@/features/blood-requests/services/blood-request.service";
import type { PublicBloodRequest } from "@/features/blood-requests/types";
import { getCurrentUser } from "@/server/auth/session";

export const metadata: Metadata = { title: "My requests" };

function RequestGrid({ requests, empty }: { requests: PublicBloodRequest[]; empty: string }) {
  if (requests.length === 0) return <p className="py-6 text-ink-muted">{empty}</p>;
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {requests.map((request) => (
        <RequestCard key={request.id} request={request} variant="owner" />
      ))}
    </div>
  );
}

export default async function MyRequestsPage() {
  const user = await getCurrentUser();
  const { active, past } = await listRequestsByOwner(user.id);

  return (
    <>
      <PageHeader
        title="My requests"
        description="Track donors, share again, or close a request."
        action={
          <ButtonLink href={routes.request} fullWidth={false}>
            New request
          </ButtonLink>
        }
      />
      <Container className="flex flex-col gap-4 pb-10 sm:pb-[72px]">
        <MyRequestsTabs
          active={<RequestGrid requests={active} empty="No active requests. Post one when you need blood." />}
          past={<RequestGrid requests={past} empty="No past requests yet." />}
        />
        <TintCard className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="type-h3">Patient needs blood regularly?</span>
            <span className="type-small text-ink-muted">
              Save a donor circle for thalassemia or dialysis patients. We&apos;ll alert them when they&apos;re eligible again.
            </span>
          </div>
          <ButtonLink href={routes.request} variant="secondary" fullWidth={false}>
            Set up a repeat request
          </ButtonLink>
        </TintCard>
      </Container>
    </>
  );
}

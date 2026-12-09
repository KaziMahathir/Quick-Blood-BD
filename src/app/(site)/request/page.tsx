import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { KNOWN_HOSPITALS } from "@/features/blood-requests/data/hospitals";
import { RequestForm } from "@/features/blood-requests/components/RequestForm";
import { countAlertableDonors } from "@/features/donors/services/donor.service";
import { BLOOD_GROUPS, isBloodGroup, type BloodGroup } from "@/lib/blood/blood-groups";

export const metadata: Metadata = { title: "Request blood — new urgent request" };

type Props = { searchParams: Promise<{ group?: string }> };

export default async function RequestBloodPage({ searchParams }: Props) {
  const { group } = await searchParams;
  const counts = await Promise.all(BLOOD_GROUPS.map((g) => countAlertableDonors(g, "Dhaka")));
  const reachByGroup = Object.fromEntries(BLOOD_GROUPS.map((g, i) => [g, counts[i] ?? 0])) as Record<BloodGroup, number>;

  return (
    <>
      <PageHeader
        title="Post a blood request"
        description="Share the details below. We alert compatible donors nearby the moment you request."
      />
      <Container className="pb-10 sm:pb-[72px]">
        <RequestForm initialGroup={isBloodGroup(group) ? group : "B-"} reachByGroup={reachByGroup} />
        <datalist id="known-hospitals">
          {KNOWN_HOSPITALS.map((h) => (
            <option key={h.name} value={h.name} />
          ))}
        </datalist>
      </Container>
    </>
  );
}

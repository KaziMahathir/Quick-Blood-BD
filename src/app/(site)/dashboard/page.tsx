import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { Avatar, initialsOf } from "@/components/ui/Avatar";
import { Card } from "@/components/ui/Card";
import { AvailabilityCard } from "@/features/donor-dashboard/components/AvailabilityCard";
import { DonationHistory } from "@/features/donor-dashboard/components/DonationHistory";
import { NextEligibleCard } from "@/features/donor-dashboard/components/NextEligibleCard";
import { RequestsForYou } from "@/features/donor-dashboard/components/RequestsForYou";
import { getDonorDashboard } from "@/features/donor-dashboard/services/dashboard.service";
import { formatMonthYear } from "@/lib/format/date";
import { getCurrentUser } from "@/server/auth/session";

export const metadata: Metadata = { title: "Donor dashboard" };

export default async function DashboardPage() {
  const user = await getCurrentUser();
  const dashboard = await getDonorDashboard(user.id);
  if (!dashboard) notFound();
  const { donor } = dashboard;

  return (
    <>
      <Container className="flex flex-wrap items-center justify-between gap-4 pt-6 pb-5 sm:pt-12 sm:pb-6">
        <div className="flex items-center gap-4">
          <Avatar text={initialsOf(donor.name)} size="lg" />
          <div className="flex flex-col">
            <span className="type-cap">Hi {user.firstName}</span>
            <h1 className="type-h2">Your donor profile</h1>
          </div>
        </div>
        <span className="type-group !text-[56px] !leading-[60px]" aria-label={`Blood group ${donor.bloodGroup}`}>
          {donor.bloodGroup}
        </span>
      </Container>

      <Container className="flex flex-col gap-6 pb-10 sm:pb-[72px]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          <NextEligibleCard
            eligibleNow={dashboard.eligibleNow}
            nextEligible={dashboard.nextEligible}
            daysLeft={dashboard.daysLeft}
            recovery={dashboard.recovery}
          />
          <AvailabilityCard available={donor.available} summary={`Up to ${donor.travelKm} km · ${donor.usuallyFree.toLowerCase()}`} />
          <Card className="flex flex-col gap-3">
            <span className="type-eyebrow">Your impact</span>
            <span className="type-h3">
              {donor.donationCount} donation{donor.donationCount === 1 ? "" : "s"}
            </span>
            {dashboard.firstDonation && <span className="type-cap">Since {formatMonthYear(dashboard.firstDonation)}</span>}
          </Card>
        </div>
        <div className="grid items-start gap-6 lg:grid-cols-2 lg:gap-8">
          <RequestsForYou
            requests={dashboard.matchingRequests}
            paused={!dashboard.eligibleNow || !donor.available}
            pausedUntil={dashboard.eligibleNow ? null : dashboard.nextEligible}
          />
          <DonationHistory donations={dashboard.donations} />
        </div>
      </Container>
    </>
  );
}

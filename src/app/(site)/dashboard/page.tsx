import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { Bell, Droplet, HeartHandshake, LogOut, MapPin, UserRound } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { AvailabilityCard } from "@/features/donor-dashboard/components/AvailabilityCard";
import { DonationHistory } from "@/features/donor-dashboard/components/DonationHistory";
import { NextEligibleCard } from "@/features/donor-dashboard/components/NextEligibleCard";
import { ProfileDetails } from "@/features/donor-dashboard/components/ProfileDetails";
import { ProfilePhone } from "@/features/donor-dashboard/components/ProfilePhone";
import { RequestsForYou } from "@/features/donor-dashboard/components/RequestsForYou";
import { getDonorDashboard } from "@/features/donor-dashboard/services/dashboard.service";
import { getSignedInDonor } from "@/server/auth/donor-auth";
import { logout } from "@/server/auth/logout.action";
import { donorContactRepository } from "@/server/repositories/donor-contact.repository";

export const metadata: Metadata = { title: "My donor profile" };

export default async function DashboardPage() {
  const session = await getSignedInDonor();
  if (!session) redirect("/sign-in");
  const dashboard = await getDonorDashboard(session.donorId);
  if (!dashboard) notFound();
  const { donor } = dashboard;
  const contact = await donorContactRepository.privateContact(donor.id);

  return (
    <div className="min-h-screen bg-[#f4f2f6] text-slate-950">
      <Container className="page-start max-w-4xl pb-12 sm:pb-20">
        <div className="flex items-center justify-between gap-3">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">My profile</h1>
          <form action={logout}>
            <button type="submit" className="inline-flex min-h-11 items-center gap-2 rounded-full border border-white/80 bg-white/85 px-4 text-xs font-semibold text-slate-700 shadow-sm transition-colors hover:text-[#A61B23]">
              <LogOut size={16} aria-hidden />
              Log out
            </button>
          </form>
        </div>
        <div className="mt-6">
          <div className="rounded-[2rem] border border-white/90 bg-white/90 px-5 py-6 shadow-[0_16px_40px_rgba(15,23,42,0.08)] sm:px-8 sm:py-8">
            <div className="text-center">
              <span className="mx-auto mb-3 grid size-20 place-items-center rounded-full border-4 border-white bg-[#f4e7ea] shadow-sm">
                <UserRound size={36} strokeWidth={1.4} className="text-[#A61B23]" aria-hidden="true" />
              </span>
              <h2 className="text-xl font-bold tracking-tight wrap-anywhere">{session.fullName || donor.name}</h2>
              <p className="mt-1 inline-flex items-center justify-center gap-1 text-xs text-slate-600">
                <MapPin size={14} aria-hidden />{[...new Set([donor.area, donor.district])].filter(Boolean).join(", ")}
              </p>
              {contact && <ProfilePhone phone={contact.phone} />}
            </div>
            <div className="mt-6 grid grid-cols-3 gap-2 text-center">
              <div className="rounded-2xl bg-[#f8f6f8] px-2 py-3">
                <Droplet size={18} className="mx-auto mb-1 text-[#A61B23]" aria-hidden="true" />
                <p className="text-lg font-bold">{donor.bloodGroup}</p><p className="text-xs text-slate-600">Blood group</p>
              </div>
              <div className="rounded-2xl bg-[#f8f6f8] px-2 py-3">
                <HeartHandshake size={18} className="mx-auto mb-1 text-[#A61B23]" aria-hidden="true" />
                <p className="text-lg font-bold">{donor.donationCount}</p><p className="text-xs text-slate-600">Donations</p>
              </div>
              <div className="rounded-2xl bg-[#f8f6f8] px-2 py-3">
                <Bell size={18} className="mx-auto mb-1 text-[#A61B23]" aria-hidden="true" />
                <p className="text-lg font-bold">{dashboard.matchingRequests.length}</p><p className="text-xs text-slate-600">Matches</p>
              </div>
            </div>
            <div className="mt-5">
              <AvailabilityCard available={donor.available} summary={`Up to ${donor.travelKm} km · ${donor.usuallyFree}`} />
            </div>
            <ProfileDetails
              done={donor.profileSteps ?? []}
              answers={{
                district: donor.district,
                area: donor.area === donor.district ? "" : donor.area,
                usuallyFree: donor.usuallyFree,
                travelKm: String(donor.travelKm),
                lastDonation: donor.lastDonation
                  ? new Date(donor.lastDonation.getTime() + 6 * 3600000).toISOString().slice(0, 10)
                  : donor.profileSteps?.includes("lastDonation") ? "never" : "",
              }}
            />
            <div className="mt-4">
              <NextEligibleCard
                eligibleNow={dashboard.eligibleNow}
                nextEligible={dashboard.nextEligible}
                daysLeft={dashboard.daysLeft}
                recovery={dashboard.recovery}
              />
            </div>
          </div>
        </div>
        <div className="mt-5 grid items-start gap-5 lg:grid-cols-2">
          <RequestsForYou requests={dashboard.matchingRequests} paused={!dashboard.eligibleNow || !donor.available} />
          <DonationHistory donations={dashboard.donations} count={donor.donationCount} />
        </div>
      </Container>
    </div>
  );
}


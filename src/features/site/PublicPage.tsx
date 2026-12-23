import { getLocale } from "@/i18n/server";
import { donorRepository } from "@/server/repositories/donor.repository";
import { isEligibleOn } from "@/lib/eligibility/donation-interval";
import { isBloodGroup } from "@/lib/blood/blood-groups";
import { listUrgentRequests } from "@/features/blood-requests/services/blood-request.service";
import { listBloodBanks } from "@/features/blood-banks/services/blood-bank.service";
import { COMMITTED_STATUSES } from "@/features/blood-requests/types";
import { SiteView, type Screen } from "./SiteView";

export async function PublicPage({ screen, group, district = "Dhaka" }: {
  screen: Screen;
  group?: string;
  district?: string;
}) {
  const now = new Date();
  const [locale, people, requests, banks] = await Promise.all([
    getLocale(),
    screen === "home" || screen === "find-blood" ? donorRepository.findMany({ district, availableOnly:true }) : [],
    screen === "home" || screen === "requests" ? listUrgentRequests(Infinity,now) : [],
    screen === "blood-banks" ? listBloodBanks() : [],
  ]);
  return <SiteView currentPage={screen} district={district} locale={locale} group={group && isBloodGroup(group) ? group : undefined}
    banks={banks.filter(b => !b.placeholder)}
    donors={people.filter(d=>isEligibleOn(d.lastDonation,now)).map(d=>({
      id:d.id, name:d.name, area:d.area, bloodGroup:d.bloodGroup, verified:d.verified,
      availableNow:true, totalDonations:d.donationCount, responseNote:d.usuallyFree,
      lastDonationDate:d.lastDonation?.toISOString() ?? null
    }))}
    urgentRequests={requests.map(q=>({
      id:q.code, bloodGroup:q.bloodGroup, area:q.area, hospital:q.hospital, bags:q.units,
      minutesAgo:Math.max(0,Math.floor((now.getTime()-q.createdAt.getTime())/60000)),
      responsesCount:q.responses.filter(r=>COMMITTED_STATUSES.includes(r.status)).length,
      needBy:q.urgency==="By 8 AM tomorrow" ? "Within 24 hours" : "Today (Urgent)",
      contactName:"Family"
    }))}/>;
}

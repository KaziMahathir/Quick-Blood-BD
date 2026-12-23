import { DonorRegistrationForm } from "@/features/donor-registration/components/DonorRegistrationForm";
import { listUrgentRequests } from "@/features/blood-requests/services/blood-request.service";
import { donorRepository } from "@/server/repositories/donor.repository";

export const metadata = {title:"Become a donor"};

export default async function DonatePage() {
  const [people, requests] = await Promise.all([donorRepository.findMany(), listUrgentRequests(Infinity)]);
  return <DonorRegistrationForm donorCount={people.length} donations={people.reduce((total,d)=>total+d.donationCount,0)} activeRequestsCount={requests.length} />;
}

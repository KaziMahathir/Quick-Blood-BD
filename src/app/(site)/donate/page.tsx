import { DonorAuthLayout } from "@/features/donor-registration/components/DonorAuthLayout";
import { DonorRegistrationForm } from "@/features/donor-registration/components/DonorRegistrationForm";

export const metadata = { title: "Become a donor" };

export default async function DonatePage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <DonorAuthLayout mode="register" next={next}>
      <DonorRegistrationForm next={next} />
    </DonorAuthLayout>
  );
}

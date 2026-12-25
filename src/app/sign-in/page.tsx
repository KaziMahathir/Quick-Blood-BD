import { DonorAuthLayout } from "@/features/donor-registration/components/DonorAuthLayout";
import { SignInForm } from "./SignInForm";

export const metadata = { title: "Donor sign-in" };

export default async function SignInPage({ searchParams }: { searchParams: Promise<{ next?: string }> }) {
  const { next } = await searchParams;
  return (
    <DonorAuthLayout mode="login" next={next}>
      <SignInForm next={next} />
    </DonorAuthLayout>
  );
}

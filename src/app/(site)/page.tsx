import { listUrgentRequests } from "@/features/blood-requests/services/blood-request.service";
import { BloodGroupShare } from "@/features/home/components/BloodGroupShare";
import { ClosingCta } from "@/features/home/components/ClosingCta";
import { CoverageMap } from "@/features/home/components/CoverageMap";
import { Hero } from "@/features/home/components/Hero";
import { Promises } from "@/features/home/components/Promises";
import { QuickTasks } from "@/features/home/components/QuickTasks";
import { SafetySection } from "@/features/home/components/SafetySection";
import { Stories } from "@/features/home/components/Stories";

/** Home, built from Figma "A1 v2 · Home" (QBBD). */
export default async function HomePage() {
  const urgent = await listUrgentRequests(3);

  return (
    <>
      <Hero urgent={urgent} />
      <QuickTasks />
      <CoverageMap />
      <Promises />
      <Stories />
      <BloodGroupShare />
      <SafetySection />
      <ClosingCta urgent={urgent} />
    </>
  );
}

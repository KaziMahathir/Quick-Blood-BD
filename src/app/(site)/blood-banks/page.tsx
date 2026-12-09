import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { PageHeader } from "@/components/layout/PageHeader";
import { routes } from "@/config/site";
import { BloodBankDirectory } from "@/features/blood-banks/components/BloodBankDirectory";
import { listBloodBanks } from "@/features/blood-banks/services/blood-bank.service";
import { isDistrict } from "@/lib/geo/bangladesh";

export const metadata: Metadata = { title: "Licensed blood banks & voluntary groups" };

type Props = { searchParams: Promise<{ district?: string }> };

export default async function BloodBanksPage({ searchParams }: Props) {
  const requested = (await searchParams).district;
  const district = isDistrict(requested) ? requested : "Dhaka";
  const banks = await listBloodBanks(district);

  return (
    <>
      <PageHeader
        back={{ href: routes.help, label: "Help & trust" }}
        title="Licensed blood banks & voluntary groups"
        description="Every listing is checked against the government's licence list. Screened blood, fair processing fees."
      />
      <Container className="pb-10 sm:pb-[72px]">
        <BloodBankDirectory district={district} banks={banks} />
      </Container>
    </>
  );
}

import Link from "next/link";
import { routes } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";
import { Callout } from "@/components/ui/Callout";
import { Card } from "@/components/ui/Card";
import { Container } from "@/components/layout/Container";
import type { BloodBank } from "@/features/blood-banks/types";
import { describeCompatibleGroupsInline } from "@/lib/blood/compatibility";
import type { BloodGroup } from "@/lib/blood/blood-groups";

interface NoMatchOptionsProps {
  group: BloodGroup;
  district: string;
  nearbyDistricts: string[];
  licensed: BloodBank[];
  voluntary: BloodBank[];
}

function SourceCard({ bank, linkLabel }: { bank: BloodBank; linkLabel: string }) {
  return (
    <Card className="flex flex-col gap-1.5">
      <span className="type-title">{bank.name}</span>
      <span className="type-cap">
        {bank.address} · {bank.hours}
      </span>
      <Link href={`${routes.bloodBanks}?district=${encodeURIComponent(bank.district)}`} className="type-small font-semibold text-brand-strong">
        {linkLabel}
      </Link>
    </Card>
  );
}

/** Shown when nobody eligible matched: broadcast wider, licensed banks, voluntary groups. */
export function NoMatchOptions({ group, district, nearbyDistricts, licensed, voluntary }: NoMatchOptionsProps) {
  const areas = [district, ...nearbyDistricts];
  const areaList = areas.length > 1 ? `${areas.slice(0, -1).join(", ")} and ${areas.at(-1)}` : district;

  return (
    <Container className="flex flex-col gap-8 pb-10 sm:pb-[72px]">
      <div className="grid items-start gap-6 lg:grid-cols-3">
        <div className="flex flex-col gap-3 rounded-[24px] border border-line bg-raised p-5 shadow-raised sm:p-7">
          <span className="type-eyebrow">1 · Fastest</span>
          <p className="type-h3">Broadcast to nearby districts</p>
          <p className="type-small text-ink-muted">
            Alert {describeCompatibleGroupsInline(group)} donors in {areaList}.
          </p>
          <ButtonLink href={`${routes.request}?group=${encodeURIComponent(group)}`}>Post urgent request</ButtonLink>
        </div>

        <div className="flex flex-col gap-3">
          <span className="type-eyebrow">2 · Licensed blood banks</span>
          {licensed.length > 0 ? (
            licensed.map((bank) => <SourceCard key={bank.id} bank={bank} linkLabel="Call or get directions" />)
          ) : (
            <Card className="type-small text-ink-muted">No licensed blood bank listed for {district} yet.</Card>
          )}
        </div>

        <div className="flex flex-col gap-3">
          <span className="type-eyebrow">3 · Voluntary groups</span>
          {voluntary.length > 0 ? (
            voluntary.map((bank) => <SourceCard key={bank.id} bank={bank} linkLabel="See all voluntary groups" />)
          ) : (
            <Card className="type-small text-ink-muted">
              No voluntary group listed for {district} yet.{" "}
              <Link href={routes.bloodBanks} className="font-semibold text-brand-strong">
                Browse the directory
              </Link>
            </Card>
          )}
        </div>
      </div>
      <Callout tone="notice">Avoid paid donors and unlicensed blood banks. Unscreened blood can carry infections.</Callout>
    </Container>
  );
}

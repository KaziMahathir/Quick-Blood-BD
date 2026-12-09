import { GroupBadge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { routes } from "@/config/site";
import type { DonorSearchParams } from "../lib/search-params";

/** White strip under the header: what is being searched, with a way back to change it. */
export function SearchSummaryBar({ query }: { query: DonorSearchParams }) {
  return (
    <div className="border-b border-line bg-white">
      <Container className="flex flex-wrap items-center gap-x-4 gap-y-3 py-4">
        <span className="text-sm leading-5 text-ink-muted">Searching for</span>
        <GroupBadge group={query.group} />
        <span className="flex items-center gap-2 text-sm leading-5 font-medium text-ink">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/ui/location.svg" alt="" width={20} height={20} />
          {query.district}
        </span>
        {query.hospital && (
          <span className="flex min-w-0 items-center gap-2 text-sm leading-5 font-medium text-ink">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/ui/hospital.svg" alt="" width={20} height={20} />
            <span className="truncate">{query.hospital}</span>
          </span>
        )}
        <ButtonLink href={`${routes.home}#search`} variant="line" fullWidth={false} className="ml-auto">
          Edit search
        </ButtonLink>
      </Container>
    </div>
  );
}

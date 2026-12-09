import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { formatDate } from "@/lib/format/date";
import type { Donation } from "../types";

export function DonationHistory({ donations }: { donations: Donation[] }) {
  return (
    <section aria-labelledby="history" className="flex flex-col gap-3">
      <h2 id="history" className="type-h3">
        Donation history
      </h2>
      {donations.length === 0 ? (
        <Card className="type-small text-ink-muted">No donations recorded yet. Your first one will show here.</Card>
      ) : (
        <Card className="px-6 py-1">
          <ul>
            {donations.map((donation) => (
              <li key={donation.id} className="flex items-center justify-between gap-3 border-b border-line py-3.5 last:border-b-0">
                <div className="flex flex-col">
                  <span className="type-small font-semibold">{donation.place}</span>
                  <span className="type-cap">
                    {formatDate(donation.date)} · {donation.purpose}
                  </span>
                </div>
                <Chip tone="ok">
                  <span aria-hidden="true">✓</span>
                  <span className="sr-only">Recorded</span>
                </Chip>
              </li>
            ))}
          </ul>
        </Card>
      )}
    </section>
  );
}

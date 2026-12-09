import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { routes } from "@/config/site";

const CARDS = [
  {
    title: "Numbers only with consent",
    body: "Donors and families see each other's number only after the donor accepts. It disappears when the request closes.",
    link: "How contact works",
    href: routes.help,
  },
  {
    title: "Never pay a donor",
    body: "Real donors never ask for bKash, Nagad or Rocket money in advance. Report it and we suspend the profile while we check.",
    link: "Fraud safety rules",
    href: routes.help,
  },
  {
    title: "Licensed blood banks only",
    body: "When no donor is nearby we show banks from the government licence list, never paid donors.",
    link: "See the directory",
    href: routes.bloodBanks,
  },
  {
    title: "Who runs Quick Blood",
    body: "A volunteer nonprofit team in Dhaka. No ads, no fees, no selling data.",
    link: "About us",
    href: routes.about,
  },
];

// Placeholders until partner logos are confirmed.
const PARTNERS = ["Voluntary group logo", "Blood bank logo", "University group logo", "Hospital logo"];

export function SafetySection() {
  return (
    <section aria-labelledby="safety" className="bg-paper">
      <Container className="flex flex-col gap-12 py-20 lg:py-[120px]">
        <div className="flex flex-col gap-4">
          <p className="text-xs leading-4 font-semibold tracking-[0.08em] text-ink-muted">SAFETY &amp; TRANSPARENCY</p>
          <h2 id="safety" className="font-display text-4xl leading-[44px] font-semibold tracking-[-0.02em] text-ink lg:text-5xl lg:leading-[52px]">
            How we keep you safe
          </h2>
        </div>
        <ul className="grid items-start gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {CARDS.map((card) => (
            <li key={card.title} className="flex flex-col items-start gap-3 rounded-xl border-2 border-line bg-white p-8">
              <h3 className="max-w-[240px] font-display text-2xl leading-7 font-semibold tracking-[-0.01em] text-ink">{card.title}</h3>
              <p className="max-w-[240px] text-base leading-6 text-ink-muted">{card.body}</p>
              <Link href={card.href} className="flex items-center gap-1.5 text-base font-semibold text-ink hover:text-brand">
                {card.link}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/home/arrow-ink.svg" alt="" width={20} height={20} />
              </Link>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap items-center gap-6">
          <p className="text-xs leading-4 font-semibold tracking-[0.08em] text-ink-muted">PARTNERS (TO CONFIRM)</p>
          {PARTNERS.map((partner) => (
            <span key={partner} className="rounded-sm border-2 border-line bg-white px-6 py-4 text-sm text-ink-muted">
              {partner}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}

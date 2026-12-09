import { Container } from "@/components/layout/Container";

const PROMISES = [
  { badge: "Today", title: "Only donors who can give today", body: "Availability and the last donation date decide who you see." },
  { badge: "0", title: "Public phone numbers", body: "A number is shared only after the donor accepts your request." },
  { badge: "60 s", title: "Our target from search to first call", body: "We test every screen against it." },
  { badge: "Free", title: "No fees. Never pay a donor.", body: "Anyone asking for bKash money in advance is reported." },
];

export function Promises() {
  return (
    <section aria-labelledby="promises" className="bg-white">
      <Container className="flex flex-col gap-10 pt-[74px] pb-[78px] lg:px-20">
        <div className="flex flex-col items-center gap-2.5 text-center">
          <p className="text-[11px] leading-4 font-semibold tracking-[0.14em] text-[#53616b]">HOW QUICK BLOOD WORKS</p>
          <h2 id="promises" className="font-display text-4xl leading-[44px] font-semibold tracking-[-0.03em] text-[#18232d] lg:text-[52px] lg:leading-[60px]">
            Fast because it&apos;s honest
          </h2>
          <p className="max-w-[630px] text-lg leading-[27px] text-[#475762]">
            No stale lists, no public numbers, no fees. These are rules the product enforces, not promises on a poster.
          </p>
        </div>
        <ul className="grid gap-3.5 md:grid-cols-2">
          {PROMISES.map((promise) => (
            <li key={promise.title} className="flex min-h-[172px] flex-col items-start gap-3.5 rounded-[20px] bg-mist px-6 py-[22px]">
              <span className="flex h-11 min-w-12 items-center justify-center rounded-[11px] bg-[#182633] px-3 text-base leading-5 font-semibold text-white">{promise.badge}</span>
              <div className="flex flex-col gap-[5px]">
                <h3 className="text-[19px] leading-[25px] font-semibold text-[#18232d]">{promise.title}</h3>
                <p className="text-base leading-6 text-[#475762]">{promise.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

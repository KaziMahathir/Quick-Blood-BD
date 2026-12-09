import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Chip } from "@/components/ui/Chip";
import { routes } from "@/config/site";
import { ContactForm } from "@/features/contact/components/ContactForm";

export const metadata: Metadata = { title: "About, blog, campaigns & contact" };

const POSTS = [
  { meta: "Guide · 4 min read", title: "What to do in the first hour after a doctor asks for blood" },
  { meta: "Donors · 3 min read", title: "Is it safe to donate every 4 months?" },
  { meta: "Safety · 2 min read", title: "How to spot a blood-donation scam" },
] as const;

export default function AboutPage() {
  return (
    <>
      <section className="bg-[linear-gradient(180deg,var(--color-blush)_0%,var(--color-surface)_100%)]">
        <Container className="max-w-[960px] pt-8 pb-10 sm:pt-16 sm:pb-14">
          <p className="type-eyebrow">Our mission</p>
          <h1 className="type-hero mt-3">
            No family should search for blood <span className="text-brand">alone.</span>
          </h1>
          <p className="type-lead mt-4">
            About 70% of blood in Bangladesh comes from family and replacement donors. Quick Blood BD connects families with safe,
            willing donors nearby, fast and privately.
          </p>
        </Container>
      </section>

      <Container className="flex flex-col gap-6 pt-4 pb-12 sm:pb-[72px]">
        {/* Campaign slots stay as placeholders until a real drive is scheduled. */}
        <div className="grid items-center gap-6 rounded-[32px] bg-ink p-7 text-white sm:p-10 lg:grid-cols-2">
          <div className="flex flex-col gap-2.5">
            <Chip tone="night" className="self-start">
              Campaign · [Date] · [Venue]
            </Chip>
            <span className="type-h2 text-white">[Campus blood drive name]</span>
            <span className="text-night-muted">Register after you donate, so we can call you when you&apos;re eligible again.</span>
          </div>
          <div className="flex flex-wrap gap-2.5 lg:justify-end">
            <ButtonLink href={routes.donate} variant="night" fullWidth={false}>
              Join the drive
            </ButtonLink>
            <ButtonLink href={routes.contact} variant="night-outline" fullWidth={false}>
              Host a campaign
            </ButtonLink>
          </div>
        </div>

        <div className="mt-6 flex items-center justify-between">
          <h2 className="type-h2">From the blog</h2>
          <Link href={routes.contact} className="font-semibold text-brand-strong">
            All posts
          </Link>
        </div>
        <ul className="grid gap-4 lg:grid-cols-3 lg:gap-6">
          {POSTS.map((post) => (
            <li key={post.title}>
              <Card className="flex h-full flex-col gap-1.5">
                <span className="type-cap">{post.meta}</span>
                <span className="type-h3">{post.title}</span>
              </Card>
            </li>
          ))}
        </ul>
      </Container>

      <section id="contact" className="scroll-mt-24">
        <Container className="grid items-start gap-6 pb-10 sm:pb-[72px] lg:grid-cols-2 lg:gap-8">
          <div className="flex flex-col gap-2.5">
            <h2 className="type-h2">Contact us</h2>
            <p className="text-ink-muted">Report a scam, partner with us, or host a campaign. We reply within a few hours.</p>
          </div>
          <ContactForm />
        </Container>
      </section>
    </>
  );
}

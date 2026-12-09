import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { routes } from "@/config/site";

const TASKS = [
  { title: "Can I donate today?", sub: "6 questions · 1 min", cta: "Check eligibility", href: routes.eligibility, photo: "/home/task-eligibility.jpg", icon: "/home/task-ic-check.svg" },
  { title: "Post an urgent request", sub: "Alerts compatible donors", cta: "Post a request", href: routes.request, photo: "/home/task-urgent.jpg", icon: "/home/task-ic-mega.svg" },
  { title: "Find a blood bank", sub: "Licensed, by district", cta: "Find a blood bank", href: routes.bloodBanks, photo: "/home/task-bank.jpg", icon: "/home/task-ic-hosp.svg" },
  { title: "Become a donor", sub: "2 minutes, free", cta: "Sign up", href: routes.donate, photo: "/home/task-donor.jpg", icon: "/home/task-ic-useradd.svg" },
  { title: "Report a scam", sub: "Reviewed within hours", cta: "Report a scam", href: routes.contact, photo: "/home/task-scam.jpg", icon: "/home/task-ic-alert.svg" },
];

export function QuickTasks() {
  return (
    <section aria-labelledby="quick-tasks" className="bg-white">
      <Container className="flex flex-col gap-7 pt-16 pb-14 lg:pt-20">
        <h2 id="quick-tasks" className="text-4xl leading-[50px] font-medium tracking-[-0.04em] text-ink lg:text-[44px]">
          Quick tasks
        </h2>
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5">
          {TASKS.map((task) => (
            <li key={task.title}>
              <Link href={task.href} className="group relative block h-[306px] overflow-hidden rounded-[17px] bg-warm shadow-card">
                <span className="absolute inset-x-0 top-0 h-40">
                  <Image src={task.photo} alt="" fill sizes="(min-width: 1000px) 20vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </span>
                <span aria-hidden="true" className="absolute inset-x-0 top-[145px] h-6 rounded-t-[14px] bg-brand" />
                <span aria-hidden="true" className="absolute inset-x-0 top-[151px] bottom-0 rounded-t-[14px] bg-warm" />
                <span className="absolute top-[123px] left-[18px] grid size-12 place-items-center rounded-[10px] bg-brand">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={task.icon} alt="" width={24} height={24} />
                </span>
                <span className="absolute inset-x-[18px] top-[184px] flex flex-col gap-[17px]">
                  <span className="text-xl leading-[23px] font-semibold tracking-[-0.02em] text-ink">{task.title}</span>
                  <span className="text-sm leading-[19px] text-ink-muted">{task.sub}</span>
                </span>
                <span className="absolute top-[269px] left-[18px] text-[13px] font-semibold text-ink underline group-hover:text-brand">{task.cta}&nbsp;&nbsp;↗</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

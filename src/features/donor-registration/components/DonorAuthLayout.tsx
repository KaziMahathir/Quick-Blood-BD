import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { BrandLogo } from "@/features/site/components/BrandLogo";
import type { ReactNode } from "react";

export function DonorAuthLayout({ mode, children, next }: { mode: "register" | "login"; children: ReactNode; next?: string }) {
  const login = mode === "login";
  const target = login ? "/donate" : "/sign-in";
  const switchHref = next && /^\/r\/[A-Z0-9]{4}$/.test(next)
    ? `${target}?next=${encodeURIComponent(next)}` : target;
  return (
    <main className="grid min-h-dvh place-items-center bg-white px-5 py-8">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex justify-center">
          <BrandLogo placement="registration" />
        </div>
        <div className="mb-6 flex justify-center">
          <Link
            href="/"
            className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A61B23]"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Home
          </Link>
        </div>
        <h1 className="mb-6 text-center text-2xl font-bold tracking-tight text-slate-950">{login ? "Sign in as a Donor" : "Register as a Donor"}</h1>
        {children}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#F5D6DC] bg-[#FDF2F4] p-3">
          <p className="text-sm font-medium text-slate-800">{login ? "New to QuickBlood BD?" : "Already registered?"}</p>
          <Link
            href={switchHref}
            className="inline-flex min-h-11 items-center justify-center rounded-lg bg-[#131924] px-4 text-sm font-semibold text-white hover:bg-[#1E2636] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#A61B23]"
          >
            {login ? "Register" : "Sign in"}
          </Link>
        </div>
      </div>
    </main>
  );
}


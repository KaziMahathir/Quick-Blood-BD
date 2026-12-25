"use client";

import { Eye, EyeOff } from "lucide-react";
import { useActionState, useState } from "react";
import { initialFormState } from "@/lib/forms/form-state";
import { signInDonor } from "@/server/auth/sign-in.action";

const inputStyle = "mt-1 block min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-950 focus-visible:outline-2 focus-visible:outline-[#A61B23]";

export function SignInForm({ next }: { next?: string }) {
  const [showPassword, setShowPassword] = useState(false);
  const [state, action, pending] = useActionState(signInDonor, initialFormState);

  return (
    <form action={action} className="space-y-3.5 text-sm text-slate-700">
      {next && <input type="hidden" name="next" value={next} />}
      <label className="block">
        Email address
        <input name="email" type="email" autoComplete="username" required maxLength={254} className={inputStyle} />
      </label>
      <div>
        <label htmlFor="login-password">Password</label>
        <div className="relative">
          <input id="login-password" name="password" type={showPassword ? "text" : "password"}
            autoComplete="current-password" required maxLength={128} className={inputStyle + " pr-16"} />
          <button type="button" aria-label={showPassword ? "Hide password" : "Show password"}
            onClick={() => setShowPassword(value => !value)}
            className="absolute inset-y-0 right-0 grid min-w-11 place-items-center rounded-lg text-slate-600 hover:text-[#A61B23] focus-visible:outline-2 focus-visible:outline-[#A61B23]">
            {showPassword ? <EyeOff className="size-4" aria-hidden /> : <Eye className="size-4" aria-hidden />}
          </button>
        </div>
      </div>
      {state.status === "error" && <p role="alert" className="text-sm text-[#B91130]">{state.message}</p>}
      <button disabled={pending} className="min-h-11 w-full rounded-lg bg-[#E11D48] px-4 text-sm font-semibold text-white hover:bg-[#BE123C] disabled:opacity-60">
        {pending ? "Signing in..." : "Sign in"}
      </button>
    </form>
  );
}


"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { BLOOD_GROUPS } from "@/lib/blood/blood-groups";
import { initialFormState } from "@/lib/forms/form-state";
import { registerDonorAction } from "../actions/register-donor.action";

const inputStyle = "mt-1 block min-h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-sm text-slate-950 focus-visible:outline-2 focus-visible:outline-[#A61B23]";

function estimateStrength(password: string) {
  const unique = new Set(password).size;
  if (password.length < 8 || unique < 4) return 0;

  const varied = /[a-z]/i.test(password) && /[^a-z\s]/i.test(password);
  return unique >= 6 && (password.length >= 12 || (password.length >= 9 && varied)) ? 2 : 1;
}

const strengthLevels = [
  { label: "Weak", width: "w-1/3", color: "bg-rose-600" },
  { label: "Fair", width: "w-2/3", color: "bg-amber-500" },
  { label: "Strong", width: "w-full", color: "bg-emerald-600" },
] as const;

export function DonorRegistrationForm({ next }: { next?: string }) {
  const [state, action, pending] = useActionState(registerDonorAction, initialFormState);
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [available, setAvailable] = useState(true);
  const [profile, setProfile] = useState({ name: "", phone: "", email: "", bloodGroup: "O+" });
  const field = (name: keyof typeof profile) => ({
    name,
    value: profile[name],
    onChange: (event: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) =>
      setProfile(previous => ({ ...previous, [name]: event.target.value })),
  });
  const strength = strengthLevels[estimateStrength(password)]!;
  const registerError = state.status === "error" ? Object.values(state.fieldErrors).join(" ") || state.message : "";
  const verifyingDemo = state.status === "demo-verification";

  return (
    <form action={action} className="space-y-3.5 text-sm text-slate-700">
      {next && <input type="hidden" name="next" value={next} />}
      <div hidden={verifyingDemo || state.status === "success"} className="space-y-3.5">
        <label className="block">Full name
          <input {...field("name")} autoComplete="name" required minLength={2} maxLength={80} className={inputStyle} />
        </label>
        <label className="block">Mobile number
          <input {...field("phone")} type="tel" autoComplete="tel" required placeholder="01712 345 678" className={inputStyle} />
        </label>
        <label className="block">Blood group
          <select {...field("bloodGroup")} className={inputStyle}>
            {BLOOD_GROUPS.map(group => <option key={group}>{group}</option>)}
          </select>
        </label>
        <input type="hidden" name="available" value={String(available)} />

        <label className="block">Email address
          <input {...field("email")} type="email" autoComplete="email" required maxLength={254} className={inputStyle} />
        </label>
        <div>
          <label htmlFor="donor-password">Password</label>
          <div className="relative">
            <input id="donor-password" name="password" type={showPassword ? "text" : "password"}
              autoComplete="new-password" required minLength={8} maxLength={128}
              value={password} onChange={event => setPassword(event.target.value)}
              aria-describedby="password-hint password-strength" className={inputStyle + " pr-16"}
            />
            <button type="button" aria-controls="donor-password"
              aria-label={showPassword ? "Hide password" : "Show password"}
              onClick={() => setShowPassword(visible => !visible)}
              className="absolute inset-y-0 right-0 grid min-w-11 place-items-center rounded-lg text-slate-600 hover:text-[#A61B23] focus-visible:outline-2 focus-visible:outline-[#A61B23]">
              {showPassword ? <EyeOff className="size-4" aria-hidden="true" /> : <Eye className="size-4" aria-hidden="true" />}
            </button>
          </div>
          <p id="password-hint" className="mt-2 text-xs text-slate-600">At least 8 characters.</p>
          <div id="password-strength" aria-live="polite" className="mt-2 text-xs font-medium">
            {password && (
              <>
                <div aria-hidden="true" className="mb-1 h-1.5 overflow-hidden rounded-full bg-slate-100">
                  <div className={`h-full ${strength.width} ${strength.color}`} />
                </div>
                <span className="sr-only">Password strength: </span>{strength.label}
              </>
            )}
          </div>
        </div>

        {registerError && <p className="text-sm text-[#B91130]" role="alert">{registerError}</p>}
        <label className="flex items-center gap-2">
          <input type="checkbox" checked={available} onChange={event => setAvailable(event.target.checked)} className="accent-[#E11D48]" />
          Available for donation
        </label>
        <button type="submit" disabled={pending}
          className="min-h-11 w-full rounded-lg bg-[#E11D48] px-4 font-semibold text-white hover:bg-[#BE123C] disabled:opacity-60">
          {pending ? "Registering..." : "Register as a Donor"}
        </button>
      </div>
      {state.status === "success" && <p className="text-sm text-emerald-800" role="status">{state.message}</p>}
      {verifyingDemo && (
        <div className="space-y-3.5">
          <h2 className="text-lg font-semibold text-slate-950">Verify your mobile number</h2>
          <p className="text-sm text-slate-600">Local demo. Enter any six digits to continue. No SMS is sent.</p>
          <label className="block">Verification code
            <input name="demoCode" type="text" inputMode="numeric" autoComplete="one-time-code"
              pattern="[0-9]{6}" maxLength={6} required className={inputStyle} />
          </label>
          {state.message && <p role="alert" className="text-sm text-[#B91130]">{state.message}</p>}
          <button type="submit" disabled={pending}
            className="min-h-11 w-full rounded-lg bg-[#E11D48] px-4 font-semibold text-white hover:bg-[#BE123C] disabled:opacity-60">
            {pending ? "Verifying..." : "Verify and register"}
          </button>
        </div>
      )}
    </form>
  );
}

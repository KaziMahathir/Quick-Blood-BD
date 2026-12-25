"use client";

import { useState, useTransition } from "react";
import { ALL_DISTRICTS } from "@/lib/geo/bangladesh";
import { updateProfile } from "../actions/profile.action";
import { completeness, steps, times, type Answers } from "../profile";

const button = "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-semibold disabled:opacity-60";
const primary = button + " bg-[#A61B23] text-white hover:bg-red-900";
const input = "min-h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-sm";

export function ProfileDetails({ answers, done }: {
  answers: Answers;
  done: string[];
}) {
  const [index, setIndex] = useState(-1);
  const [error, setError] = useState("");
  const [pending, start] = useTransition();
  const [never, setNever] = useState(answers.lastDonation === "never");
  const [field, question] = steps[index] ?? steps[0];
  const progress = completeness(done);
  const options = field === "district" ? ALL_DISTRICTS : field === "usuallyFree" ? times : null;

  function go(next: number) {
    setError("");
    setNever(answers.lastDonation === "never");
    setIndex(next < steps.length ? next : -1);
  }

  function save(key: string, value: string | boolean, advance = false) {
    setError("");
    start(async () => {
      try {
        const message = await updateProfile(key, value);
        if (message) setError(message);
        else if (advance) go(index + 1);
      } catch {
        setError("Couldn’t save changes. Please try again.");
      }
    });
  }

  return (
    <section aria-label="Profile details" className="mt-5 border-t border-slate-200 pt-5">
      <div className="grid items-center gap-5 lg:grid-cols-3 lg:gap-8">
        <div className="flex flex-wrap items-center gap-4 lg:col-span-3">
          <div className="min-w-48 flex-1">
            <h2 className="flex justify-between gap-2 text-sm font-semibold">Profile completeness <span className="text-[#A61B23]">{progress}%</span></h2>
            <div role="progressbar" aria-label="Profile completeness" aria-valuenow={progress} className="my-2 h-2 overflow-hidden rounded-full bg-rose-100">
              <div style={{ width: progress + "%" }} className="h-full rounded-full bg-[#B91130] transition-all" />
            </div>
          </div>
          <button className={primary} disabled={pending} aria-expanded={index >= 0}
            onClick={() => go(index >= 0 ? -1 : Math.max(0, steps.findIndex(([key]) => !done.includes(key))))}>
            {index >= 0 ? "Close" : progress === 100 ? "Edit details" : "Complete profile"}
          </button>
        </div>
      </div>
      {index >= 0 && (
        <form key={field} className="mt-5 border-t border-slate-100 pt-5" onSubmit={e => {
          e.preventDefault();
          save(field, field === "lastDonation" && never ? "never" : String(new FormData(e.currentTarget).get("answer")), true);
        }}>
          <fieldset disabled={pending} className="mx-auto max-w-md space-y-3">
            <legend className="text-xs text-slate-500">Step {index + 1} of {steps.length} · Optional</legend>
            <label className="block font-semibold" htmlFor="answer">{question}</label>
            {options ? (
              <select id="answer" name="answer" defaultValue={answers[field]} className={input} required>
                {options.map(option => <option key={option}>{option}</option>)}
              </select>
            ) : field === "lastDonation" ? (
              <>
                <input id="answer" type="date" name="answer" className={input} disabled={never} required
                  defaultValue={answers.lastDonation === "never" ? "" : answers.lastDonation} />
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={never} onChange={e => setNever(e.target.checked)} />I haven’t donated yet</label>
              </>
            ) : (
              <input id="answer" name="answer" className={input} required defaultValue={answers[field]}
                {...(field === "area" ? { type: "text", minLength: 2, maxLength: 60 } : { type: "number", min: 1, max: 500 })} />
            )}
            <p className="text-xs text-slate-600">{field === "lastDonation" ? "Used to calculate your waiting period." : "Shown on your donor listing. Leave out your address and contact details."}</p>
            <div className="flex flex-wrap justify-end gap-1">
              {index > 0 && <button type="button" className={button + " mr-auto"} onClick={() => go(index - 1)}>Back</button>}
              <button type="button" className={button} onClick={() => go(index + 1)}>Skip</button>
              <button className={primary}>{index === steps.length - 1 ? "Save" : "Save & next"}</button>
            </div>
          </fieldset>
        </form>
      )}
      {error && <p role="alert" className="mt-3 text-sm text-red-700">{error}</p>}
    </section>
  );
}


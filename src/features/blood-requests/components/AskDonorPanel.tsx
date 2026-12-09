"use client";

import { useActionState } from "react";
import { displayGroup } from "@/components/ui/Badge";
import { SelectBox } from "@/components/ui/SelectBox";
import { KNOWN_HOSPITALS } from "@/features/blood-requests/data/hospitals";
import { initialFormState } from "@/lib/forms/form-state";
import { askDonorAction } from "../actions/donor-ask.actions";
import { URGENCY_OPTIONS } from "../types";

interface AskDonorPanelProps {
  donorId: string;
  firstName: string;
  /** Patient's group from the search. */
  bloodGroup: string;
  /** Hospital from the search; when missing the panel asks for one. */
  hospital: string | null;
  district: string;
}

const BAG_OPTIONS = [1, 2, 3, 4];

/** A3 v3 "Ask panel": confirms group and hospital, asks for bags and deadline, then sends the request. */
export function AskDonorPanel({ donorId, firstName, bloodGroup, hospital, district }: AskDonorPanelProps) {
  const [state, action, pending] = useActionState(askDonorAction, initialFormState);
  const errors = state.status === "error" ? state.fieldErrors : {};
  const hospitals = KNOWN_HOSPITALS.filter((h) => h.district === district);

  return (
    <form action={action} className="flex flex-col gap-4 rounded-2xl border border-line bg-white p-6 shadow-[0_2px_4px_rgba(0,0,0,0.2)]">
      <h2 className="font-display text-2xl leading-8 font-semibold text-ink">Ask {firstName} to donate</h2>
      <input type="hidden" name="donorId" value={donorId} />
      <input type="hidden" name="bloodGroup" value={bloodGroup} />

      <dl className="flex flex-col gap-2 rounded-md bg-paper p-4 text-sm leading-5">
        <div className="flex justify-between gap-4">
          <dt className="text-ink-muted">Blood group</dt>
          <dd className="font-medium text-ink">{displayGroup(bloodGroup)}</dd>
        </div>
        {hospital && (
          <div className="flex justify-between gap-4">
            <dt className="text-ink-muted">Hospital</dt>
            <dd className="text-right font-medium text-ink">{hospital.replace(/\s+Hospital$/i, "")}</dd>
          </div>
        )}
      </dl>
      {hospital ? (
        <input type="hidden" name="hospital" value={hospital} />
      ) : (
        <SelectBox id="ask-hospital" name="hospital" label="Hospital" icon="/ui/hospital.svg" defaultValue={hospitals[0]?.name ?? ""} error={errors.hospital}>
          {hospitals.map((h) => (
            <option key={h.name} value={h.name}>
              {h.name}
            </option>
          ))}
        </SelectBox>
      )}

      <SelectBox id="ask-units" name="units" label="Bags needed" icon="/ui/drop-20.svg" defaultValue="2" error={errors.units}>
        {BAG_OPTIONS.map((n) => (
          <option key={n} value={n}>
            {n} bag{n === 1 ? "" : "s"}
          </option>
        ))}
      </SelectBox>
      <SelectBox id="ask-urgency" name="urgency" label="Needed by" icon="/ui/clock.svg" defaultValue={URGENCY_OPTIONS[0]} error={errors.urgency}>
        {URGENCY_OPTIONS.map((u) => (
          <option key={u}>{u}</option>
        ))}
      </SelectBox>

      <p className="flex items-start gap-3 text-sm leading-5 text-ink-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/ui/shield-green.svg" alt="" width={20} height={20} className="shrink-0" />
        {firstName} sees this request, not your number. You see each other’s number only after {firstName} says yes.
      </p>

      {state.status === "error" && state.message && (
        <p role="alert" className="text-sm leading-5 text-brand">
          {state.message}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="inline-flex h-14 w-full items-center justify-center gap-2 rounded-sm bg-brand px-6 text-base leading-6 font-semibold text-white transition-colors hover:bg-brand-strong disabled:opacity-60"
      >
        {pending ? "Sending…" : `Ask ${firstName} to donate`}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {!pending && <img src="/ui/arrow-white.svg" alt="" width={20} height={20} />}
      </button>
      <p className="text-sm leading-5 text-ink-muted">We’ll confirm your phone with a one-time code. No account needed.</p>
    </form>
  );
}

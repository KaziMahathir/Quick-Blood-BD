import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Clock3, MapPin, Navigation, Droplet } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { routes, siteConfig } from "@/config/site";
import { answerRequest } from "@/features/blood-requests/actions/donor-ask.actions";
import { OwnerRequestActions } from "@/features/blood-requests/components/OwnerRequestActions";
import { ConfirmDonationButton } from "@/features/blood-requests/components/ConfirmDonationButton";
import { RequestDonorList } from "@/features/blood-requests/components/RequestDonorList";
import { SharePanel } from "@/features/blood-requests/components/SharePanel";
import { bagsLabel } from "@/features/blood-requests/lib/request-display";
import { AcceptedView, DeclinedView, WaitingView } from "@/features/blood-requests/components/direct/DirectAskViews";
import { getRequestByCode } from "@/features/blood-requests/services/blood-request.service";
import { getDirectAskView } from "@/features/blood-requests/services/donor-ask.service";
import { directionsUrl } from "@/features/blood-banks/lib/directions-url";
import { compatibleDonorGroups } from "@/lib/blood/compatibility";
import { canDonate } from "@/lib/blood/compatibility";
import { isEligibleOn } from "@/lib/eligibility/donation-interval";
import { formatDate, formatTime } from "@/lib/format/date";
import { getCurrentUser } from "@/server/auth/session";
import { donorRepository } from "@/server/repositories/donor.repository";
import { confirmedCount } from "@/features/blood-requests/lib/request-display";

type Props = { params: Promise<{ code: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const found = await getRequestByCode((await params).code);
  if (!found) return { title: "Request not found" };
  const r = found.request;
  return {
    title: `${r.bloodGroup} blood needed at ${r.hospital}`,
    description: `${bagsLabel(r.units)} of ${r.bloodGroup} needed at ${r.hospital}, ${r.area}.`,
  };
}

export default async function RequestPage({ params }: Props) {
  const [{ code }, user] = await Promise.all([params, getCurrentUser()]);
  const found = await getRequestByCode(code, user.id);
  if (!found) notFound();
  const { request, isOwner } = found;

  if (isOwner && request.kind === "direct" && request.status === "open") {
    const view = await getDirectAskView(request.code, user.id);
    if (view) {
      const State = view.accepted.length > 0 ? AcceptedView : view.waiting.length > 0 ? WaitingView : DeclinedView;
      return (
        <div className="bg-[#FCFCFD]">
          <Container className="grid items-start gap-6 page-start pb-16 lg:grid-cols-[minmax(0,864fr)_minmax(0,432fr)]">
            <State view={view} />
          </Container>
        </div>
      );
    }
  }

  const isOpen = request.status === "open" && request.neededBy > new Date();
  const status = isOpen ? "Blood needed" : request.status === "fulfilled" ? "Request fulfilled" : "Request closed";
  const shareUrl = `${siteConfig.url}${routes.requestPage(request.code)}`;
  const groups = compatibleDonorGroups(request.bloodGroup);
  const donor = await donorRepository.findById(user.id);
  const alreadyResponded = request.responses.some(response => response.donorId === user.id);
  const canConfirm = isOpen && request.kind === "broadcast" && !isOwner && donor?.available &&
    canDonate(donor.bloodGroup, request.bloodGroup) && isEligibleOn(donor.lastDonation) &&
    !alreadyResponded && confirmedCount(request.responses) < request.units;
  const canAnswer = isOpen && request.kind === "direct" &&
    request.responses.some(response => response.donorId === user.id && response.status === "asked");

  return (
    <main className="min-h-screen bg-[#FCFCFD] text-slate-950">
      <Container className="page-start max-w-4xl pb-16">
        <Link href="/requests" className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#A61B23]">
          <ArrowLeft size={16} aria-hidden /> All requests
        </Link>
        <div className="mt-3 space-y-4">
          <section aria-labelledby="request-title" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="flex min-w-0 items-center gap-4">
                <span className="grid size-16 shrink-0 place-items-center rounded-2xl border border-[#F5D6DC] bg-[#FDF2F4] text-xl font-bold text-[#B91130]">
                  {request.bloodGroup}
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-semibold uppercase tracking-wide text-[#A61B23]">{status}</p>
                  <h1 id="request-title" className="text-xl font-bold tracking-tight sm:text-2xl">
                    {bagsLabel(request.units)} of {request.bloodGroup}
                  </h1>
                </div>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">#{request.code}</span>
            </div>
            <div className="mt-5 grid gap-3 border-t border-slate-100 pt-5 text-sm sm:grid-cols-2">
              <p className="flex items-start gap-2"><Clock3 size={17} className="mt-0.5 shrink-0 text-[#A61B23]" aria-hidden />
                <span>Needed by <strong>{formatTime(request.neededBy)}, {formatDate(request.neededBy)}</strong></span>
              </p>
              <p className="flex items-start gap-2"><MapPin size={17} className="mt-0.5 shrink-0 text-[#A61B23]" aria-hidden />
                <span>{request.area}, {request.district}</span>
              </p>
            </div>
          </section>

          <section aria-labelledby="hospital-title" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
            <h2 id="hospital-title" className="text-base font-bold">Hospital</h2>
            <p className="mt-2 text-sm font-semibold wrap-anywhere">{request.hospital}</p>
            {request.ward && <p className="mt-1 text-sm text-slate-600">Ward {request.ward}</p>}
            {request.reason && <p className="mt-1 text-sm text-slate-600">{request.reason}</p>}
            {request.details && <p className="mt-3 text-sm text-slate-700">{request.details}</p>}
            <a href={directionsUrl({ name: request.hospital, address: `${request.area}, ${request.district}` })}
              target="_blank" rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#A61B23] hover:underline">
              <Navigation size={16} aria-hidden /> Get directions
            </a>
          </section>

          <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
            <RequestDonorList request={request} />
            {canAnswer && (
              <form action={answerRequest.bind(null, request.code)} className="mt-5 flex flex-wrap gap-3">
                <button name="reply" value="accept" className="min-h-11 rounded-lg bg-[#0F172A] px-5 text-sm font-semibold text-white">Accept request</button>
                <button name="reply" value="decline" className="min-h-11 rounded-lg border border-slate-200 px-5 text-sm font-semibold">Decline</button>
              </form>
            )}
            {isOwner && isOpen && <OwnerRequestActions code={request.code} />}
          </section>

          {isOpen && (
            <>
              <section aria-labelledby="help-title" className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-7">
                <div className="flex items-start gap-3">
                  <Droplet size={20} className="mt-0.5 shrink-0 text-[#A61B23]" aria-hidden />
                  <div>
                    <h2 id="help-title" className="text-base font-bold">Can you help?</h2>
                    <p className="mt-1 text-sm text-slate-600">Compatible donor groups are {groups.join(", ")}. The blood bank confirms eligibility.</p>
                    <div className="mt-4 flex flex-wrap items-center gap-3">
                      {canConfirm ? <ConfirmDonationButton code={request.code} /> : alreadyResponded ? (
                        <span className="text-sm font-semibold text-emerald-700">You responded to this request</span>
                      ) : !donor ? (
                        <>
                          <Link href={`/donate?next=${encodeURIComponent(routes.requestPage(request.code))}`} className="inline-flex min-h-11 items-center rounded-lg bg-[#A61B23] px-5 text-sm font-semibold text-white hover:bg-red-800">Register to donate</Link>
                          <Link href={`/sign-in?next=${encodeURIComponent(routes.requestPage(request.code))}`} className="inline-flex min-h-11 items-center rounded-lg border border-slate-200 px-5 text-sm font-semibold text-slate-900 hover:bg-slate-50">Already registered? Sign in</Link>
                        </>
                      ) : null}
                      <Link href={routes.eligibility} className="inline-flex min-h-11 items-center text-sm font-semibold text-[#A61B23] hover:underline">
                        Check eligibility
                      </Link>
                    </div>
                    {canConfirm && <p className="mt-2 text-xs text-slate-600">Your name will appear here after you confirm. The blood bank will check if you can donate.</p>}
                  </div>
                </div>
              </section>
              <SharePanel url={shareUrl} message={`${bagsLabel(request.units)} of ${request.bloodGroup} needed at ${request.hospital}.`} />
            </>
          )}
        </div>
      </Container>
    </main>
  );
}

"use client";
import { useContext } from "react";
import { SignedInContext } from "./SignedInContext";
import {useRouter} from 'next/navigation';
import type { BloodBank } from '@/features/blood-banks/types';
import type { CommunityStory } from './types/blood';
import { LOCALE_COOKIE } from '@/i18n/locale';
import { useState } from 'react';
import type {
  BloodGroup,
  Donor,
  NeedByOption,
  SearchTab,
  UrgentRequest,
} from './types/blood';
import type { Language } from './data/copy';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { ImpactStatsStrip } from './components/ImpactStatsStrip';
import { HomePreviewRows } from './components/HomePreviewRows';
import { BloodCompatibilitySection } from './components/BloodCompatibilitySection';
import { FindBloodPage } from './components/FindBloodPage';
import { BloodBanksPage } from './components/BloodBanksPage';
import { RequestsPage } from './components/RequestsPage';



import { PostRequestSection } from './components/PostRequestSection';
import { QuickActionsSection } from './components/QuickActionsSection';
import { CoverageMapSection } from './components/CoverageMapSection';
import { ValuePropSection } from './components/ValuePropSection';
import { StoriesSection } from './components/StoriesSection';
import { BloodStatsSection } from './components/BloodStatsSection';
import { SafetyTrustSection } from './components/SafetyTrustSection';
import { FaqSection } from './components/FaqSection';
import { BottomCtaAndFooter } from './components/BottomCtaAndFooter';

export type Screen = 'home' | 'about' | 'find-blood' | 'blood-banks' | 'requests' | 'stories' | 'request-blood' | 'other';

export function SiteView({currentPage, district="Dhaka", locale, donors=[], urgentRequests=[], banks=[], group, children}: {
  currentPage: Screen;
  district?: string;
  locale: Language;
  donors?: Donor[];
  urgentRequests?: UrgentRequest[];
  banks?: BloodBank[];
  group?: BloodGroup;
  children?: React.ReactNode;
}) {
  const router = useRouter();
  const signedIn = useContext(SignedInContext);
  const [story,setStory] = useState<CommunityStory | null>(null);
  const [language,changeLanguage] = useState(locale);
  const setLanguage = (value:Language) => {
    document.cookie = LOCALE_COOKIE + '=' + value + '; Path=/; Max-Age=31536000; SameSite=Lax';
    document.documentElement.lang = value;
    changeLanguage(value);
    router.refresh();
  };
  const goHome = (id?:string) => router.push(id ? '/#'+id : '/');
  const requestGroup = (g?: BloodGroup) => router.push(g ? '/request?group='+encodeURIComponent(g) : '/request');
  const openRequestPage = () => requestGroup();
  const openFindBloodPage = () => router.push('/find');
  const jumpToSearch = openFindBloodPage;
  const openBloodBanksPage = () => router.push('/blood-banks');
  const openStoriesPage = () => router.push('/stories');
  const openAboutPage = () => router.push('/about');
  const openRequestsPage = (id?:string) => router.push(typeof id === 'string' ? '/r/'+encodeURIComponent(id) : '/requests');
  const handleRespondUrgentRequest = openRequestsPage;
  const bloodBankArea = 'All districts';
  // Search bar shared state
  const [activeSearchTab, setActiveSearchTab] = useState<SearchTab>('find');
  const [searchBloodGroup, setSearchBloodGroup] = useState<BloodGroup | 'All'>(group ?? 'All');
  const [searchArea, setSearchArea] = useState<string>('All Dhaka');
  const [searchNeedBy, setSearchNeedBy] = useState<NeedByOption>('Today (Urgent)');

  return (
    <div className="min-h-screen bg-white text-slate-900">
      <Navbar
          language={language}
          signedIn={signedIn}
          onChangeLanguage={setLanguage}
          onOpenRequestModal={openRequestPage}
          onOpenSignInModal={() => router.push(signedIn ? '/dashboard' : '/sign-in')}
          onJumpToSearch={jumpToSearch}
          onOpenRequestsPage={openRequestsPage}
          onOpenBloodBanks={() => openBloodBanksPage()}
          onOpenStories={openStoriesPage}
          onOpenAbout={openAboutPage}
          onGoHome={goHome}
        />

      <main className="bg-white">
        {currentPage === 'request-blood' ? (
          <PostRequestSection
            language={language}
            initialGroup={group}
            onOpenDonorModal={() => router.push('/donate')}
          />
        ) : currentPage === 'find-blood' ? (
          <FindBloodPage district={district}
            language={language}
            donors={donors}
            initialBloodGroup={searchBloodGroup}
            initialArea={searchArea}
            onBackHome={() => goHome()}
            onOpenRequestPage={openRequestPage}
          />
        ) : currentPage === 'blood-banks' ? (
          <BloodBanksPage banks={banks}
            language={language}
            initialArea={bloodBankArea}
            onBackHome={() => goHome()}
          />
        ) : currentPage === 'stories' ? (
          <div className="min-h-[75vh] bg-white">
            <StoriesSection
              language={language}
              onSelectStory={(story) => setStory(story)}
            />
            <BloodStatsSection
              language={language}
              onRegisterBloodGroup={() => router.push('/donate')}
            />
          </div>
        ) : currentPage === 'about' ? (
          <div className="min-h-[75vh] bg-white">
            <section className="bg-gradient-to-b from-[#FFF9FA] to-white border-b border-slate-100 page-start pb-10 sm:pb-14">
              <div className="page-width">
                <h1 className="page-title max-w-3xl">
                  Connecting voluntary blood donors across Bangladesh.
                </h1>
                <p className="page-intro">
                  100% free, zero middlemen, and built to help families find safe, verified donors
                  in minutes.
                </p>
              </div>
            </section>
            <CoverageMapSection language={language} />
            <QuickActionsSection
              language={language}
              onCheckEligibility={() => router.push('/donate/eligibility')}
              onPostRequest={openRequestPage}
              onViewBloodBanks={() => openBloodBanksPage()}
              onJoinDonors={() => router.push('/donate')}
              onReportScam={() => router.push('/help')}
            />
            <ValuePropSection language={language} />
            <BloodCompatibilitySection
              onFindDonors={(group) => {
                router.push('/find?group=' + encodeURIComponent(group));
              }}
            />
          </div>
        ) : currentPage === 'requests' ? (
          <RequestsPage
            urgentRequests={urgentRequests}
            onBackHome={() => goHome()}
            onOpenPostRequest={openRequestPage}
            onRespondRequest={handleRespondUrgentRequest}
          />
        ) : currentPage !== 'home' ? children : (
          <>
            <HeroSection
              language={language}
              isSignedIn={signedIn}
              donors={donors}
              urgentRequests={urgentRequests}
              searchBloodGroup={searchBloodGroup}
              searchArea={searchArea}
              searchNeedBy={searchNeedBy}
              activeSearchTab={activeSearchTab}
              onChangeSearchTab={setActiveSearchTab}
              onChangeSearchBloodGroup={setSearchBloodGroup}
              onChangeSearchArea={setSearchArea}
              onChangeSearchNeedBy={setSearchNeedBy}
              onOpenRequestModal={(prefill) => requestGroup(prefill?.bloodGroup)}
              onOpenDonorModal={() => router.push('/donate')}
              onOpenUrgentModal={(selectedRequestId) =>
                openRequestsPage(selectedRequestId)
              }
              onOpenBloodBanksModal={openBloodBanksPage}
              onOpenReportModal={() => router.push('/help')}
            />

            <ImpactStatsStrip
              donorsCount={donors.length}
              livesImpactedCount={donors.reduce((sum, d) => sum + d.totalDonations, 0)}
              activeRequestsCount={urgentRequests.length}
            />

            <HomePreviewRows
              urgentRequests={urgentRequests}
              donors={donors}
              onViewAllRequests={openRequestsPage}
              onViewAllDonors={openFindBloodPage}
              onRespondRequest={handleRespondUrgentRequest}
            />

            <SafetyTrustSection
              language={language}
              onOpenReportModal={() => router.push('/help')}
            />
          </>
        )}

        <div className={currentPage === 'home' ? 'qb-signature-gradient' : ''}>
          {currentPage === 'home' && <FaqSection language={language} />}

          <BottomCtaAndFooter
              language={language}
              onChangeLanguage={setLanguage}
              urgentRequests={urgentRequests}
              onBecomeDonor={() => router.push('/donate')}
              onOpenRequestModal={openRequestPage}
              onOpenUrgentModal={(selectedRequestId) =>
                openRequestsPage(selectedRequestId)
              }
              onOpenBloodBanksModal={() => openBloodBanksPage()}
              onOpenEligibilityModal={() => router.push('/donate/eligibility')}
              onOpenReportModal={() => router.push('/help')}
              onJumpToSearch={jumpToSearch}
              onOpenStories={openStoriesPage}
              showCtaBanner={currentPage === 'home' || currentPage === 'about'}
              seamlessFooter={currentPage === 'home'}
            />
        </div>
      </main>


      {story && <dialog ref={node=>{if(node && !node.open) node.showModal()}} onClose={()=>setStory(null)} className="m-auto w-full max-w-xl rounded-3xl p-6 backdrop:bg-black/50">
        <form method="dialog"><button className="float-right p-2">Close</button></form>
        <h2 className="text-2xl font-bold">{story.title}</h2>
        <img src={story.image} alt={story.imageAlt} className="my-5 w-full rounded-xl"/>
        {story.fullStory.map((p,i)=><p className="mb-4" key={i}>{p}</p>)}
        <strong>{story.authorName}</strong>
      </dialog>}
    </div>
  );
}

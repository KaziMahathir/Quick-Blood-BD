import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import type { CommunityStory, StoryFilter } from '../types/blood';
import { COMMUNITY_STORIES } from '../data/seedData';
import { HOMEPAGE_COPY, type Language } from '../data/copy';

interface StoriesSectionProps {
  language: Language;
  onSelectStory: (story: CommunityStory) => void;
}

const FILTER_OPTIONS: StoryFilter[] = ['All', 'Recipients', 'Donors', 'Emergencies'];

export function StoriesSection({ language, onSelectStory }: StoriesSectionProps) {
  const [activeFilter, setActiveFilter] = useState<StoryFilter>('All');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const t = HOMEPAGE_COPY[language].stories;

  const visibleStories =
    activeFilter === 'All'
      ? COMMUNITY_STORIES
      : COMMUNITY_STORIES.filter((story) => story.category === activeFilter);

  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="bg-white page-start pb-16 sm:pb-24"
    >
      <div className="page-width">
        <div>
          <h1 id="stories-heading" className="page-title">
            {t.headline}
          </h1>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter community stories"
            className="page-gap inline-flex flex-wrap items-center gap-2"
          >
            {FILTER_OPTIONS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61B23] ${
                    isActive
                      ? 'bg-[#A61B23] text-white'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-950'
                  }`}
                >
                  {t.filters[filter]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Card Editorial Story Row */}
        <div
          data-testid="stories-grid"
          className={`page-gap grid grid-cols-1 gap-6 ${
            visibleStories.length === 1
              ? 'max-w-md mx-auto'
              : visibleStories.length === 2
                ? 'md:grid-cols-2 max-w-4xl mx-auto'
                : 'md:grid-cols-3'
          }`}
        >
          {visibleStories.map((story) => {
            const localized = t.items[story.id];
            const tagLabel = localized?.tagLabel ?? story.tagLabel;
            const location = localized?.location ?? story.location;
            const title = localized?.title ?? story.title;
            const excerpt = localized?.excerpt ?? story.excerpt;

            return (
              <article
                key={story.id}
                className="bg-[#F7F8FA] rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col hover:border-slate-300 transition-colors"
              >
                <div className="aspect-[4/3] w-full bg-slate-200 overflow-hidden">
                  {!failedImages[story.id] ? (
                    <img
                      src={story.image}
                      alt={story.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({ ...prev, [story.id]: true }))
                      }
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-slate-200 to-slate-300 flex items-center justify-center p-6 text-center">
                      <span className="text-sm font-semibold text-slate-600">{location}</span>
                    </div>
                  )}
                </div>

                <div className="p-5 sm:p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                    <span className="font-semibold text-[#A61B23]">{tagLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span>{location}</span>
                  </div>

                  <h3 className="mt-2.5 text-lg font-bold text-slate-950 tracking-tight leading-snug">
                    {title}
                  </h3>

                  <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">{excerpt}</p>

                  <button
                    type="button"
                    onClick={() => onSelectStory(story)}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-900 hover:text-[#A61B23] transition-colors self-start cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#A61B23] rounded"
                  >
                    <span>{t.readStory}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

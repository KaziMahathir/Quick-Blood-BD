"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { routes } from "@/config/site";

type StoryFilter = "All" | "Recipients" | "Donors" | "Emergencies";

const STORIES = [
  {
    id: "story-uttara",
    category: "Recipients" as const,
    tagLabel: "Recipient Family",
    location: "Uttara, Dhaka",
    title: "Found two O− donors in 22 minutes at midnight",
    excerpt:
      "When my father needed urgent surgery in Uttara, we posted a request and connected directly with two nearby university donors without paying a single taka.",
    image: "/images/story_family_uttara_1797445576830.jpg",
    imageAlt: "Family waiting outside hospital in Dhaka",
  },
  {
    id: "story-emergency",
    category: "Emergencies" as const,
    tagLabel: "Emergency Ward",
    location: "Shahbagh, Dhaka",
    title: "Coordinated 3 bags of B+ for dengue care at DMCH",
    excerpt:
      "Compatibility matching helped us locate verified donors within 4 km of Dhaka Medical College Hospital before morning rounds.",
    image: "/images/story_emergency_hospital_1797445577850.jpg",
    imageAlt: "Doctors and hospital corridor during emergency care",
  },
  {
    id: "story-student",
    category: "Donors" as const,
    tagLabel: "Regular Donor",
    location: "Dhanmondi, Dhaka",
    title: "Donated 6 times safely with 90-day reminders",
    excerpt:
      "I keep my availability toggled on when I am free between classes. Knowing my number stays private until someone genuinely needs help gives me peace of mind.",
    image: "/images/story_student_donor_1797445578822.jpg",
    imageAlt: "University student blood donor smiling",
  },
];

const FILTERS: StoryFilter[] = ["All", "Recipients", "Donors", "Emergencies"];

export function Stories() {
  const [activeFilter, setActiveFilter] = useState<StoryFilter>("All");

  const visibleStories =
    activeFilter === "All"
      ? STORIES
      : STORIES.filter((story) => story.category === activeFilter);

  return (
    <section
      id="stories"
      aria-labelledby="stories-heading"
      className="bg-white py-16 sm:py-24 border-t border-slate-100"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold tracking-[0.14em] text-[#A61B23] uppercase">
            COMMUNITY STORIES
          </p>
          <h2
            id="stories-heading"
            className="font-display mt-2.5 text-3xl sm:text-4xl font-semibold tracking-[-0.015em] text-slate-950"
          >
            Real families, real donors
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            How communities across Bangladesh help each other in critical moments.
          </p>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter community stories"
            className="mt-7 inline-flex flex-wrap items-center justify-center gap-2"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    isActive
                      ? "bg-[#A61B23] text-white"
                      : "bg-slate-100 text-slate-700 hover:bg-slate-200 hover:text-slate-950"
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Card Editorial Story Row */}
        <div
          className={`mt-11 grid grid-cols-1 gap-6 ${
            visibleStories.length === 1
              ? "max-w-md mx-auto"
              : visibleStories.length === 2
                ? "md:grid-cols-2 max-w-4xl mx-auto"
                : "md:grid-cols-3"
          }`}
        >
          {visibleStories.map((story) => (
            <article
              key={story.id}
              className="bg-[#F7F8FA] rounded-2xl border border-slate-200/80 overflow-hidden flex flex-col hover:border-slate-300 transition-colors"
            >
              <div className="aspect-[4/3] w-full bg-slate-200 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={story.image}
                  alt={story.imageAlt}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-5 sm:p-6 flex-1 flex flex-col">
                <div className="flex items-center gap-2 text-xs font-medium text-slate-500">
                  <span className="font-semibold text-[#A61B23]">{story.tagLabel}</span>
                  <span aria-hidden="true">·</span>
                  <span>{story.location}</span>
                </div>

                <h3 className="mt-2.5 text-lg font-bold text-slate-950 tracking-tight leading-snug">
                  {story.title}
                </h3>
                <p className="mt-2 text-sm text-slate-600 leading-relaxed flex-1">
                  {story.excerpt}
                </p>

                <Link
                  href={routes.donate}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#A61B23] hover:text-[#7F1D1D] transition-colors self-start"
                >
                  <span>Join as a donor</span>
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

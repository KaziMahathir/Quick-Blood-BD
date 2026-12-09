export const siteConfig = {
  name: "Quick Blood BD",
  shortName: "Quick Blood",
  description: "Fast, trusted blood search for Bangladesh. Find donors who can give today and call them privately.",
  url: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3003",
  /** Public short-link host shown on request pages. */
  shortLinkHost: "quickblood.bd/r",
} as const;

/** Route map — the single place page paths are defined. */
export const routes = {
  home: "/",
  find: "/find",
  donor: (id: string) => `/donors/${id}`,
  request: "/request",
  requestPage: (code: string) => `/r/${code}`,
  myRequests: "/my-requests",
  donate: "/donate",
  eligibility: "/donate/eligibility",
  dashboard: "/dashboard",
  help: "/help",
  bloodBanks: "/blood-banks",
  about: "/about",
  contact: "/about#contact",
} as const;

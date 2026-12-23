import { PublicPage } from "@/features/site/PublicPage";

export default async function Page({ searchParams }: { searchParams: Promise<{group?:string; district?:string}> }) {
  const {group, district} = await searchParams;
  return <PublicPage screen="request-blood" group={group} district={district} />;
}

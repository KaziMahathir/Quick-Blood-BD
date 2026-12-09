import { Container } from "@/components/layout/Container";
import { Skeleton } from "@/components/ui/Skeleton";

export default function Loading() {
  return (
    <Container className="flex flex-col gap-6 py-10 sm:py-12" aria-busy="true" aria-label="Loading">
      <Skeleton className="h-10 w-2/3 max-w-[480px]" />
      <Skeleton className="h-5 w-1/2 max-w-[360px]" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Skeleton className="h-44" />
        <Skeleton className="h-44" />
        <Skeleton className="h-44" />
      </div>
    </Container>
  );
}

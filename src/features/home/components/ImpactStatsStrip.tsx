import { Droplet, HeartHandshake, MapPin, Users } from "lucide-react";

interface ImpactStatsStripProps {
  donorsCount?: number;
  livesImpactedCount?: number;
  activeRequestsCount?: number;
}

export function ImpactStatsStrip({
  donorsCount = 1200,
  livesImpactedCount = 480,
  activeRequestsCount = 18,
}: ImpactStatsStripProps) {
  const stats = [
    {
      id: "donors",
      value: `${donorsCount}+`,
      label: "Registered donors",
      icon: Users,
    },
    {
      id: "lives",
      value: `${livesImpactedCount}+`,
      label: "Lives impacted",
      icon: HeartHandshake,
    },
    {
      id: "requests",
      value: `${activeRequestsCount}`,
      label: "Active requests",
      icon: Droplet,
    },
    {
      id: "districts",
      value: "64",
      label: "Districts covered",
      icon: MapPin,
    },
  ];

  return (
    <section
      aria-label="Network impact statistics"
      className="bg-transparent py-6 sm:py-10"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mx-auto grid max-w-5xl grid-cols-4 items-start gap-1 sm:gap-6">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="min-w-0 flex flex-col items-center text-center"
              >
                <span className="mb-1 flex h-5 items-center justify-center text-[#A61B23] sm:mb-2 sm:h-6">
                  <Icon className="size-4 sm:size-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-lg leading-none sm:text-3xl font-bold tracking-tight text-slate-950 tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mx-auto mt-1 max-w-[70px] text-[10px] leading-[1.25] sm:mt-2 sm:max-w-none sm:text-sm font-medium text-slate-500">
                    {stat.label}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

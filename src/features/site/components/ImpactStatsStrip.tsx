import { Droplet, HeartHandshake, MapPin, Users } from 'lucide-react';

interface ImpactStatsStripProps {
  donorsCount: number;
  livesImpactedCount: number;
  activeRequestsCount: number;
}

export function ImpactStatsStrip({
  donorsCount,
  livesImpactedCount,
  activeRequestsCount,
}: ImpactStatsStripProps) {
  const stats = [
    {
      id: 'donors',
      value: `${donorsCount}+`,
      label: 'Registered donors',
      icon: Users,
    },
    {
      id: 'lives',
      value: `${livesImpactedCount}+`,
      label: 'Lives impacted',
      icon: HeartHandshake,
    },
    {
      id: 'requests',
      value: `${activeRequestsCount}`,
      label: 'Active requests',
      icon: Droplet,
    },
    {
      id: 'districts',
      value: '64',
      label: 'Districts covered',
      icon: MapPin,
    },
  ];

  return (
    <section
      aria-label="Network impact statistics"
      className="bg-transparent pt-8 pb-12 sm:pt-10 sm:pb-14"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-y lg:divide-y-0 lg:divide-x divide-slate-200 border-y border-slate-200">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div
                key={stat.id}
                className="px-5 py-6 sm:px-7 sm:py-8 flex flex-col items-start justify-between gap-3"
              >
                <span className="w-10 h-10 rounded-xl bg-[#FBF0F1] border border-[#F1D5D8] text-[#A61B23] flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 tabular-nums">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs sm:text-sm font-medium text-slate-500">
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

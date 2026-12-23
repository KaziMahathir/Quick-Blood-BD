interface BloodDropBrandProps {
  className?: string;
}

export function BloodDropBrand({ className = 'w-5 h-6' }: BloodDropBrandProps) {
  return (
    <svg
      viewBox="0 0 24 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M12 1.2C12 1.2 2.2 12.1 2.2 19.2C2.2 24.6124 6.58761 29 12 29C17.4124 29 21.8 24.6124 21.8 19.2C21.8 12.1 12 1.2 12 1.2Z"
        fill="url(#qb-brand-drop)"
      />
      <defs>
        <linearGradient id="qb-brand-drop" x1="12" y1="1.2" x2="12" y2="29" gradientUnits="userSpaceOnUse">
          <stop stopColor="#C81336" />
          <stop offset="1" stopColor="#A30E2A" />
        </linearGradient>
      </defs>
    </svg>
  );
}

interface BloodGroupDropProps {
  group: string;
}

export function BloodGroupDrop({ group }: BloodGroupDropProps) {
  const gradId = `qb-group-drop-${group.replace(/[^a-zA-Z0-9]/g, '')}`;
  const displayGroup = group.replace('-', '−');
  return (
    <div
      className="relative flex h-[48px] w-[40px] shrink-0 items-center justify-center drop-shadow-[0_4px_8px_rgba(176,18,38,0.20)]"
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg" className="h-[48px] w-[40px]">
        <path
          d="M20 1.5C20 1.5 4.2 18.8 4.2 30.4C4.2 39.29 11.27 46.5 20 46.5C28.73 46.5 35.8 39.29 35.8 30.4C35.8 18.8 20 1.5 20 1.5Z"
          fill={`url(#${gradId})`}
        />
        <path
          d="M11.6 29.8C11.6 25.1 13.7 20.6 15.8 17.2"
          stroke="rgba(255,255,255,0.26)"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <defs>
          <linearGradient id={gradId} x1="20" y1="1.5" x2="20" y2="46.5" gradientUnits="userSpaceOnUse">
            <stop stopColor="#D63245" />
            <stop offset="0.55" stopColor="#BA172C" />
            <stop offset="1" stopColor="#9B0F21" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute inset-x-0 top-[63%] -translate-y-1/2 text-center text-[13px] font-bold tracking-tight text-white tabular-nums">
        {displayGroup}
      </span>
    </div>
  );
}

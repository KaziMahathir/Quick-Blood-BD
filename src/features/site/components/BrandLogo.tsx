import Image from 'next/image';

type Placement = 'header' | 'footer';

export function BrandLogo({ placement }: { placement: Placement }) {
  const header = placement === 'header';
  // Exclude the transparent margins while preserving the original artwork.
  return (
    <span className={`relative block aspect-[1440/448] max-w-full overflow-hidden ${header ? "w-[min(46vw,192px)]" : "w-[228px]"}` }>
      <Image
        src="/brand/header-nonprofit.png"
        alt="QuickBlood BD — A Non-Profit Organization"
        width={1536}
        height={1024}
        priority={header}
        sizes={header ? '(max-width: 417px) 49vw, 205px' : '244px'}
        className="absolute h-auto max-w-none"
        style={{ width: '106.667%', left: '-3.89%', top: '-62.5%' }}
      />
    </span>
  );
}

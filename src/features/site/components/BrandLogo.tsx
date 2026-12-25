import Image from 'next/image';

const logoStyles = {
  header: { width: 'w-[min(43vw,192px)]', sizes: '(max-width: 417px) 49vw, 205px' },
  footer: { width: 'w-[228px]', sizes: '244px' },
  registration: { width: 'w-72', sizes: '(max-width: 328px) 94vw, 307px' },
};

export function BrandLogo({ placement }: { placement: keyof typeof logoStyles }) {
  const { width, sizes } = logoStyles[placement];
  // Exclude the transparent margins while preserving the original artwork.
  return (
    <span className={`relative block aspect-[1440/448] max-w-full overflow-hidden ${width}`}>
      <Image
        src="/brand/header-nonprofit.png"
        alt="QuickBlood BD — A Non-Profit Organization"
        width={1536}
        height={1024}
        priority={placement !== 'footer'}
        sizes={sizes}
        className="absolute h-auto max-w-none"
        style={{ width: '106.667%', left: '-3.89%', top: '-62.5%' }}
      />
    </span>
  );
}

import { Building2 } from 'lucide-react';
import { getCompanyLogo } from '@/data/companyLogos';
import camyRedLogo from '@/assets/camy-logo-red-transparent.webp';

type Placement = 'home' | 'listing' | 'detail' | 'timeline';
interface CompanyLogoProps {
  companyId: string;
  companyName: string;
  placement?: Placement;
  className?: string;
  imageClassName?: string;
  logoUrl?: string;
}

// Visible artwork bounds within each original file. This removes empty margins
// at render time, without changing any of the company's logo artwork.
const artwork: Record<
  string,
  { width: number; height: number; x: number; y: number; canvasWidth: number }
> = {
  'united-electricals-engineering': { width: 924, height: 1007, x: 118, y: 124, canvasWidth: 1254 },
  'supun-super-center': { width: 650, height: 225, x: 215, y: 427, canvasWidth: 1080 },
  'supun-arcade-residency': { width: 500, height: 190, x: 98, y: 178, canvasWidth: 721 },
  'camy-global': { width: 550, height: 190, x: 248, y: 437, canvasWidth: 1080 },
  'camy-smart': { width: 240, height: 155, x: 238, y: 210, canvasWidth: 717 },
  rodsons: { width: 340, height: 220, x: 362, y: 402, canvasWidth: 1080 },
};

// Independent art direction for every company in each page context.
const sizes: Record<Placement, Record<string, [number, number]>> = {
  timeline: {
    'supun-traders': [82, 66],
    'supun-super-center': [92, 48],
    'supun-arcade-residency': [94, 48],
    'area-56': [86, 45],
    'supun-aerosoft': [94, 56],
    'aerostar-home-appliances': [76, 64],
    'camy-smart': [88, 60],
    rodsons: [88, 58],
    'new-camy-smart': [88, 52],
    'fuji-industries': [92, 58],
  },
  home: {
    'united-electricals-engineering': [160, 150],
    ecotemp: [270, 110],
    'supun-traders': [190, 150],
    'supun-traders-distributors': [190, 150],
    'supun-super-center': [245, 105],
    'supun-arcade-residency': [270, 120],
    'area-56': [235, 100],
    'supun-aerosoft': [245, 125],
    'aerostar-home-appliances': [185, 150],
    'camy-smart': [215, 145],
    rodsons: [225, 145],
    'new-camy-smart': [245, 130],
    'fuji-industries': [245, 130],
    'camy-global': [260, 110],
  },
  listing: {
    'united-electricals-engineering': [150, 145],
    ecotemp: [315, 128],
    'supun-traders': [173, 141],
    'supun-traders-distributors': [173, 141],
    'supun-super-center': [308, 125],
    'supun-arcade-residency': [315, 133],
    'area-56': [293, 125],
    'supun-aerosoft': [263, 136],
    'aerostar-home-appliances': [158, 138],
    'camy-smart': [203, 136],
    rodsons: [203, 136],
    'new-camy-smart': [278, 131],
    'fuji-industries': [263, 138],
    'camy-global': [315, 128],
  },
  detail: {
    'united-electricals-engineering': [140, 130],
    ecotemp: [280, 115],
    'supun-traders': [155, 125],
    'supun-traders-distributors': [155, 125],
    'supun-super-center': [270, 105],
    'supun-arcade-residency': [280, 115],
    'area-56': [260, 105],
    'supun-aerosoft': [245, 120],
    'aerostar-home-appliances': [150, 125],
    'camy-smart': [185, 120],
    rodsons: [185, 120],
    'new-camy-smart': [255, 115],
    'fuji-industries': [245, 125],
    'camy-global': [280, 110],
  },
};

export const CompanyLogo = ({
  companyId,
  companyName,
  placement = 'listing',
  className = '',
  imageClassName = '',
  logoUrl,
}: CompanyLogoProps) => {
  if (
    !logoUrl &&
    companyId === 'fuji-industries' &&
    placement !== 'home' &&
    placement !== 'listing'
  )
    return null;

  const sourceId = companyId === 'supun-traders-distributors' ? 'supun-traders' : companyId;
  const logo =
    logoUrl ||
    (sourceId === 'new-camy-smart' || sourceId === 'fuji-industries'
      ? camyRedLogo
      : getCompanyLogo(sourceId));
  const bounds = logoUrl
    ? undefined
    : (placement === 'listing' || placement === 'home') && sourceId === 'supun-aerosoft'
      ? { width: 730, height: 280, x: 174, y: 402, canvasWidth: 1080 }
      : artwork[sourceId];
  const [maxWidth, maxHeight] = sizes[placement][companyId] || [180, 90];
  const ratio = bounds ? bounds.width / bounds.height : undefined;
  const width = ratio ? Math.min(maxWidth, maxHeight * ratio) : maxWidth;
  return (
    <div
      className={`${className.split(/\s+/).includes('absolute') ? 'absolute' : 'relative'} flex items-center justify-center overflow-hidden ${sourceId === 'aerostar-home-appliances' ? 'bg-transparent' : 'bg-white'} ${className}`}
    >
      {logo ? (
        bounds ? (
          <div
            className="relative shrink-0 overflow-hidden"
            style={{
              width: `min(${width}px, calc(var(--company-logo-height, ${maxHeight}px) * ${ratio}))`,
              maxWidth: '100%',
              aspectRatio: `${bounds.width} / ${bounds.height}`,
            }}
          >
            <img
              src={logo}
              alt={`${companyName} logo`}
              loading="lazy"
              className="absolute block !max-w-none"
              style={{
                width: `${(bounds.canvasWidth / bounds.width) * 100}%`,
                height: 'auto',
                left: `${(-bounds.x / bounds.width) * 100}%`,
                top: `${(-bounds.y / bounds.height) * 100}%`,
              }}
            />
          </div>
        ) : (
          <img
            src={logo}
            alt={`${companyName} logo`}
            loading="lazy"
            className={`block object-contain ${imageClassName}`}
            style={{
              width: maxWidth,
              maxWidth: '100%',
              maxHeight: `min(${maxHeight}px, var(--company-logo-height, ${maxHeight}px), 100%)`,
              height: 'auto',
            }}
          />
        )
      ) : (
        <Building2 className="text-primary/45" size={28} aria-hidden="true" />
      )}
    </div>
  );
};

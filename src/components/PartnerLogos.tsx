import React from 'react';

export interface PartnerBrand {
  id: string;
  name: string;
  category: string;
  description: string;
}

export const PARTNER_BRANDS: PartnerBrand[] = [
  {
    id: 'subzero-wolf',
    name: 'Sub-Zero & Wolf',
    category: 'Luxury Appliances',
    description: 'Premier refrigeration, wine preservation, and professional cooking instruments.',
  },
  {
    id: 'cambria',
    name: 'Cambria',
    category: 'Engineered Quartz',
    description: 'American-made natural quartz surfaces with nonporous, maintenance-free elegance.',
  },
  {
    id: 'kohler',
    name: 'Kohler',
    category: 'Plumbing & Fixtures',
    description: 'Bold architectural plumbing design and innovative smart shower systems.',
  },
  {
    id: 'dornbracht',
    name: 'Dornbracht',
    category: 'Architectural Fittings',
    description: 'German precision engineered brassware and spa water controls.',
  },
  {
    id: 'ann-sacks',
    name: 'Ann Sacks',
    category: 'Bespoke Tile & Stone',
    description: 'Handcrafted artisan ceramic, marble mosaic, and custom slab collections.',
  },
  {
    id: 'poggenpohl',
    name: 'Poggenpohl',
    category: 'Custom Cabinetry',
    description: 'Historic German luxury cabinetry craftsmanship and architectural joinery.',
  },
  {
    id: 'miele',
    name: 'Miele',
    category: 'German Engineering',
    description: 'Precision built-in dishwashing, steam ovens, and coffee systems.',
  },
  {
    id: 'waterworks',
    name: 'Waterworks',
    category: 'Luxury Brassware',
    description: 'Classic European design heritage fittings, hardware, and tub fixtures.',
  },
];

export const SubZeroWolfLogo: React.FC<{ className?: string }> = ({ className = 'h-10' }) => (
  <svg
    viewBox="0 0 280 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Sub-Zero & Wolf Logo"
  >
    {/* Sub-Zero Snowflake / Crown Shield Icon */}
    <g transform="translate(10, 8)">
      <rect x="0" y="0" width="44" height="44" rx="3" fill="#171717" />
      {/* Snowflake / Precision Cross */}
      <path d="M22 8V36M10 22H34M13.5 13.5L30.5 30.5M30.5 13.5L13.5 30.5" stroke="#C5A880" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="22" cy="22" r="4" fill="#171717" stroke="#C5A880" strokeWidth="1.8" />
    </g>

    {/* SUB-ZERO Text */}
    <text x="64" y="28" fill="#171717" fontFamily="Georgia, serif" fontSize="17" fontWeight="700" letterSpacing="1.5">
      SUB-ZERO
    </text>

    {/* Divider & WOLF Red Badge */}
    <g transform="translate(64, 34)">
      <rect x="0" y="0" width="52" height="14" fill="#C0392B" rx="1" />
      <text x="26" y="10.5" fill="#FFFFFF" fontFamily="sans-serif" fontSize="9.5" fontWeight="900" letterSpacing="2" textAnchor="middle">
        WOLF
      </text>
      <text x="60" y="10" fill="#6B655F" fontFamily="sans-serif" fontSize="8" fontWeight="600" letterSpacing="1">
        APPLIANCES
      </text>
    </g>
  </svg>
);

export const CambriaLogo: React.FC<{ className?: string }> = ({ className = 'h-10' }) => (
  <svg
    viewBox="0 0 240 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Cambria Logo"
  >
    {/* Cambria Crest / Dragon Motif */}
    <g transform="translate(10, 10)">
      <path
        d="M20 2L36 12V28L20 38L4 28V12L20 2Z"
        fill="#FAF9F6"
        stroke="#171717"
        strokeWidth="1.8"
      />
      {/* Inner Stylized C Dragon */}
      <path
        d="M23 11C18 11 14 15 14 20C14 25 18 29 23 29C26 29 28.5 27.5 29.5 25.5H24.5V22.5H31V25C29.5 29.5 26.5 31.5 22.5 31.5C16 31.5 11 26.5 11 20C11 13.5 16 8.5 22.5 8.5C26 8.5 29 10 30.5 12.5L28 14.5C27 12.5 25 11 23 11Z"
        fill="#C5A880"
      />
    </g>

    {/* CAMBRIA Wordmark */}
    <text x="56" y="32" fill="#171717" fontFamily="Georgia, serif" fontSize="21" fontWeight="600" letterSpacing="3">
      CAMBRIA
    </text>
    <text x="57" y="44" fill="#6B655F" fontFamily="sans-serif" fontSize="7" fontWeight="600" letterSpacing="2.5">
      USA NATURAL QUARTZ
    </text>
  </svg>
);

export const KohlerLogo: React.FC<{ className?: string }> = ({ className = 'h-10' }) => (
  <svg
    viewBox="0 0 220 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Kohler Logo"
  >
    {/* KOHLER Bold Architectural Typography */}
    <g transform="translate(10, 12)">
      {/* K Icon Box */}
      <rect x="0" y="0" width="34" height="34" fill="#171717" />
      <path d="M10 8V26M10 17L22 8M12 15.5L24 26" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="square" />

      {/* KOHLER Text */}
      <text x="44" y="24" fill="#171717" fontFamily="Arial Black, sans-serif" fontSize="22" fontWeight="900" letterSpacing="2">
        KOHLER
      </text>
      <text x="45" y="34" fill="#C5A880" fontFamily="sans-serif" fontSize="7" fontWeight="700" letterSpacing="3">
        EST. 1873
      </text>
    </g>
  </svg>
);

export const DornbrachtLogo: React.FC<{ className?: string }> = ({ className = 'h-10' }) => (
  <svg
    viewBox="0 0 250 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Dornbracht Logo"
  >
    {/* Architectural Ring Icon */}
    <g transform="translate(12, 10)">
      <circle cx="20" cy="20" r="18" stroke="#171717" strokeWidth="2" fill="none" />
      <circle cx="20" cy="20" r="12" stroke="#C5A880" strokeWidth="1.5" fill="none" />
      <circle cx="20" cy="20" r="4" fill="#171717" />
    </g>

    {/* DORNBRACHT Text */}
    <text x="60" y="30" fill="#171717" fontFamily="sans-serif" fontSize="16" fontWeight="800" letterSpacing="4">
      DORNBRACHT
    </text>
    <text x="61" y="42" fill="#6B655F" fontFamily="sans-serif" fontSize="7.5" fontWeight="600" letterSpacing="3">
      CULTUR AM LEBEN
    </text>
  </svg>
);

export const AnnSacksLogo: React.FC<{ className?: string }> = ({ className = 'h-10' }) => (
  <svg
    viewBox="0 0 240 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Ann Sacks Logo"
  >
    {/* Mosaic Tile Grid Icon */}
    <g transform="translate(10, 10)">
      <rect x="0" y="0" width="18" height="18" fill="#171717" />
      <rect x="22" y="0" width="18" height="18" fill="#C5A880" />
      <rect x="0" y="22" width="18" height="18" fill="#C5A880" />
      <rect x="22" y="22" width="18" height="18" fill="#171717" />
    </g>

    {/* ANN SACKS Wordmark */}
    <text x="60" y="28" fill="#171717" fontFamily="Georgia, serif" fontSize="18" fontWeight="600" letterSpacing="2.5">
      ANN SACKS
    </text>
    <text x="61" y="40" fill="#6B655F" fontFamily="sans-serif" fontSize="8" fontWeight="600" letterSpacing="4">
      TILE & STONE
    </text>
  </svg>
);

export const PoggenpohlLogo: React.FC<{ className?: string }> = ({ className = 'h-10' }) => (
  <svg
    viewBox="0 0 250 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Poggenpohl Logo"
  >
    {/* Cabinet Grid Box */}
    <g transform="translate(10, 12)">
      <rect x="0" y="0" width="36" height="36" fill="none" stroke="#171717" strokeWidth="2" />
      <line x1="18" y1="0" x2="18" y2="36" stroke="#171717" strokeWidth="1.5" />
      <rect x="4" y="4" width="10" height="10" fill="#C0392B" />
      <rect x="22" y="22" width="10" height="10" fill="#C5A880" />
    </g>

    {/* poggenpohl Text */}
    <text x="56" y="32" fill="#171717" fontFamily="Helvetica, Arial, sans-serif" fontSize="21" fontWeight="700" letterSpacing="1">
      poggenpohl
    </text>
    <text x="57" y="44" fill="#6B655F" fontFamily="sans-serif" fontSize="7.5" fontWeight="600" letterSpacing="3">
      LUXURY KITCHENS SINCE 1892
    </text>
  </svg>
);

export const MieleLogo: React.FC<{ className?: string }> = ({ className = 'h-10' }) => (
  <svg
    viewBox="0 0 200 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Miele Logo"
  >
    <g transform="translate(10, 12)">
      {/* Red Miele Box */}
      <rect x="0" y="0" width="120" height="34" fill="#B01B1B" rx="2" />
      <text x="60" y="24" fill="#FFFFFF" fontFamily="Georgia, serif" fontSize="20" fontWeight="900" fontStyle="italic" textAnchor="middle" letterSpacing="1">
        Miele
      </text>
    </g>
    <text x="138" y="32" fill="#171717" fontFamily="sans-serif" fontSize="7.5" fontWeight="800" letterSpacing="2">
      GERMANY
    </text>
  </svg>
);

export const WaterworksLogo: React.FC<{ className?: string }> = ({ className = 'h-10' }) => (
  <svg
    viewBox="0 0 250 60"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-label="Waterworks Logo"
  >
    <g transform="translate(10, 10)">
      {/* Interlocking W Crest */}
      <circle cx="20" cy="20" r="18" fill="#171717" />
      <text x="20" y="26" fill="#C5A880" fontFamily="Georgia, serif" fontSize="16" fontWeight="700" textAnchor="middle">
        W
      </text>
    </g>
    <text x="56" y="29" fill="#171717" fontFamily="Georgia, serif" fontSize="18" fontWeight="600" letterSpacing="3">
      WATERWORKS
    </text>
    <text x="57" y="41" fill="#6B655F" fontFamily="sans-serif" fontSize="7.5" fontWeight="600" letterSpacing="3">
      NEW YORK • LONDON
    </text>
  </svg>
);

export const BRAND_LOGO_COMPONENTS: Record<string, React.FC<{ className?: string }>> = {
  'subzero-wolf': SubZeroWolfLogo,
  'cambria': CambriaLogo,
  'kohler': KohlerLogo,
  'dornbracht': DornbrachtLogo,
  'ann-sacks': AnnSacksLogo,
  'poggenpohl': PoggenpohlLogo,
  'miele': MieleLogo,
  'waterworks': WaterworksLogo,
};

interface PartnerLogosProps {
  title?: string;
  subtitle?: string;
  showDescriptions?: boolean;
}

export const PartnerLogosSection: React.FC<PartnerLogosProps> = ({
  title = 'Quality Materials. Trusted Partners.',
  subtitle = 'We specify and install materials exclusively from the world’s leading luxury architectural manufacturers.',
  showDescriptions = false,
}) => {
  return (
    <section id="partners-section" className="py-16 bg-[#FAF9F6] border-t border-[#EFECE6]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10 text-center">
        <div className="max-w-2xl mx-auto space-y-2">
          <div className="text-[11px] font-sans font-semibold uppercase tracking-[0.25em] text-[#C5A880]">
            Manufacturing Excellence
          </div>
          <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#171717]">
            {title}
          </h2>
          {subtitle && (
            <p className="text-xs sm:text-sm text-[#6B655F] font-sans font-light leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        {/* Partner Logos Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
          {PARTNER_BRANDS.slice(0, 6).map((brand) => {
            const LogoComp = BRAND_LOGO_COMPONENTS[brand.id];
            return (
              <div
                key={brand.id}
                id={`partner-logo-card-${brand.id}`}
                className="bg-white border border-[#EFECE6] p-5 h-28 flex flex-col items-center justify-center space-y-2 hover:border-[#C5A880] hover:shadow-md transition-all duration-300 group rounded-none"
              >
                {LogoComp ? (
                  <div className="w-full h-12 flex items-center justify-center opacity-85 group-hover:opacity-100 group-hover:scale-105 transition-all">
                    <LogoComp className="max-h-11 w-auto max-w-full" />
                  </div>
                ) : (
                  <div className="font-serif text-base font-semibold text-[#171717]">
                    {brand.name}
                  </div>
                )}
                <div className="text-[9px] font-sans font-semibold text-[#6B655F] uppercase tracking-wider">
                  {brand.category}
                </div>
              </div>
            );
          })}
        </div>

        {/* Extended Brand Marquee Strip */}
        <div className="pt-4 border-t border-[#EFECE6] flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[11px] font-sans text-[#6B655F]">
          <span className="font-semibold text-[#171717] uppercase tracking-widest text-[10px]">
            Also Certified Installers For:
          </span>
          <span className="hover:text-[#171717] transition-colors">Miele</span>
          <span>•</span>
          <span className="hover:text-[#171717] transition-colors">Waterworks</span>
          <span>•</span>
          <span className="hover:text-[#171717] transition-colors">Schluter Systems</span>
          <span>•</span>
          <span className="hover:text-[#171717] transition-colors">Gaggenau</span>
          <span>•</span>
          <span className="hover:text-[#171717] transition-colors">Lutron Homeworks</span>
        </div>
      </div>
    </section>
  );
};

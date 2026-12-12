import type { ClubItem } from '../data/campusData';

const COVER_PALETTES: Record<
  ClubItem['coverVariant'],
  { bgFrom: string; bgTo: string; accent: string; label: string }
> = {
  sic: { bgFrom: '#162f5c', bgTo: '#2c589d', accent: '#7eb2ff', label: 'SCIENCE & INNOVATION' },
  code: { bgFrom: '#1a2749', bgTo: '#394f8a', accent: '#93c5fd', label: 'CODE HACK LABS' },
  tap: { bgFrom: '#45301a', bgTo: '#8a6236', accent: '#fcd34d', label: 'CAREERS & PLACEMENT' },
  sports: { bgFrom: '#1b4338', bgTo: '#387564', accent: '#6ee7b7', label: 'ATHLETICS & TEAMS' },
  eco: { bgFrom: '#193f29', bgTo: '#3c7a57', accent: '#86efac', label: 'GREEN CAMPUS' },
  literary: { bgFrom: '#3d2444', bgTo: '#794d7f', accent: '#f0abfc', label: 'WORDS & DEBATE' },
  udaan: { bgFrom: '#4d2b16', bgTo: '#9c6038', accent: '#fdba74', label: 'COMMUNITY IMPACT' },
  rang: { bgFrom: '#4a2035', bgTo: '#96496b', accent: '#f9a8d4', label: 'STAGE & RHYTHM' },
  ecell: { bgFrom: '#183642', bgTo: '#34697d', accent: '#67e8f9', label: 'VENTURE & STARTUPS' },
  aacs: { bgFrom: '#3f3318', bgTo: '#866f3a', accent: '#fde68a', label: 'ART & CULTURE' },
};

export function ClubCoverArt({ variant, title }: { variant: ClubItem['coverVariant']; title: string }) {
  const palette = COVER_PALETTES[variant];

  return (
    <div
      className="relative w-full h-[88px] rounded-[7px] overflow-hidden select-none flex items-end p-2.5"
      style={{
        background: `linear-gradient(135deg, ${palette.bgFrom} 0%, ${palette.bgTo} 100%)`,
      }}
      role="img"
      aria-label={`${title} banner`}
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        viewBox="0 0 280 96"
        fill="none"
        preserveAspectRatio="xMidYMid slice"
      >
        <circle cx="242" cy="18" r="44" stroke={palette.accent} strokeWidth="1.5" />
        <circle cx="242" cy="18" r="24" stroke={palette.accent} strokeWidth="1" strokeDasharray="3 3" />
        <path d="M0 78 C60 52, 120 92, 200 60 C235 46, 260 58, 280 48" stroke={palette.accent} strokeWidth="1.2" />
        <rect x="16" y="14" width="28" height="28" rx="6" stroke={palette.accent} strokeWidth="1" opacity="0.7" />
      </svg>
      <div className="relative z-10 flex items-center justify-between w-full">
        <span className="text-[9px] font-semibold tracking-[0.08em] text-white/85 uppercase">
          {palette.label}
        </span>
        <span
          className="w-2 h-2 rounded-full opacity-90"
          style={{ backgroundColor: palette.accent }}
        />
      </div>
    </div>
  );
}

export function EventThumbArt({ variant, title }: { variant: 'sic' | 'aacs'; title: string }) {
  const palette = COVER_PALETTES[variant];

  return (
    <div
      className="w-[78px] h-[84px] shrink-0 rounded-[8px] relative overflow-hidden flex flex-col justify-between p-2 select-none"
      style={{
        background: `linear-gradient(145deg, ${palette.bgFrom} 0%, ${palette.bgTo} 100%)`,
      }}
      role="img"
      aria-label={title}
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-25 pointer-events-none"
        viewBox="0 0 80 84"
        fill="none"
      >
        <circle cx="64" cy="16" r="22" stroke={palette.accent} strokeWidth="1.5" />
        <path d="M8 72 L34 46 L52 60 L74 34" stroke={palette.accent} strokeWidth="1.4" />
      </svg>
      <span className="relative z-10 text-[9px] font-bold tracking-wider text-white/80">
        {variant.toUpperCase()}
      </span>
      <span className="relative z-10 text-[10px] font-bold text-white leading-tight truncate">
        {title}
      </span>
    </div>
  );
}

export function NewsThumbArt({ variant }: { variant: 'sic' | 'code' | 'admin' }) {
  const map = {
    sic: COVER_PALETTES.sic,
    code: COVER_PALETTES.code,
    admin: COVER_PALETTES.tap,
  };
  const palette = map[variant];

  return (
    <div
      className="w-[58px] h-[66px] shrink-0 rounded-[7px] relative overflow-hidden flex items-center justify-center select-none"
      style={{
        background: `linear-gradient(150deg, ${palette.bgFrom} 0%, ${palette.bgTo} 100%)`,
      }}
    >
      <svg className="w-7 h-7 opacity-85" viewBox="0 0 28 28" fill="none">
        <rect x="4" y="5" width="20" height="18" rx="4" stroke={palette.accent} strokeWidth="1.6" />
        <path d="M8 11H20M8 15H16M8 19H13" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  );
}

export function StudentAvatar({ name, size = 'sm' }: { name: string; size?: 'sm' | 'lg' }) {
  const initials = name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')
    .toUpperCase();

  const dimensions = size === 'lg' ? 'w-[76px] h-[76px] text-xl border-4 border-white shadow-md' : 'w-[34px] h-[34px] text-xs';

  return (
    <div
      className={`${dimensions} rounded-full shrink-0 flex items-center justify-center font-bold text-white select-none`}
      style={{
        background: 'linear-gradient(135deg, #14264d 0%, #3157a4 100%)',
      }}
      aria-label={`${name} avatar`}
    >
      {initials}
    </div>
  );
}

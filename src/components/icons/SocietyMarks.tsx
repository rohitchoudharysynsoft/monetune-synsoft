import type { SocietyNodeId } from '@/types/marketing';

const SOCIETY_NODE_IMAGE_SRC: Partial<Record<SocietyNodeId, string>> = {
  prs: '/prs-B75Pm5WP.png',
  gema: '/gema-10vnga7k.png',
  sacem: '/sacem-kGnIit6a.png',
  ascap: '/ascap-hZ2Cusuj.png',
  jasrac: '/jasrac-CDUNEtxe.png',
};

/**
 * Society node marks sized with full-width/height containers so they scale
 * proportionally inside percentage-sized circular nodes on every viewport.
 */
export function SocietyNodeLogo({ id }: { id: SocietyNodeId }) {
  const imageSrc = SOCIETY_NODE_IMAGE_SRC[id];

  if (imageSrc) {
    return (
      <img
        src={imageSrc}
        alt=""
        aria-hidden="true"
        draggable={false}
        className="h-full w-full object-contain"
      />
    );
  }

  return (
    <svg viewBox="0 0 72 32" className="h-full w-full" aria-hidden="true">
      <text
        x="36"
        y="23"
        textAnchor="middle"
        fill="#E11D38"
        fontSize="24"
        fontWeight="800"
        letterSpacing="-0.6"
        fontFamily="Inter, sans-serif"
      >
        200+
      </text>
    </svg>
  );
}

export function MarqueeSocietyLogo({ id, name }: { id: string; name: string }) {
  switch (id) {
    case 'abramus':
      return (
        <div className="flex flex-col items-center gap-1 opacity-65 transition-opacity duration-200 hover:opacity-100">
          <svg viewBox="0 0 36 32" className="h-7 w-7" aria-hidden="true">
            <rect
              x="5"
              y="4"
              width="26"
              height="24"
              rx="7"
              stroke="currentColor"
              strokeWidth="4"
              fill="none"
            />
            <circle cx="24" cy="21" r="3" fill="currentColor" />
          </svg>
          <span className="text-[10px] font-semibold tracking-wider text-zinc-400">abramus</span>
        </div>
      );

    case 'acam':
      return (
        <div className="flex items-center opacity-65 transition-opacity duration-200 hover:opacity-100">
          <svg viewBox="0 0 46 46" className="h-10 w-10" aria-hidden="true">
            <circle cx="23" cy="23" r="18" stroke="currentColor" strokeWidth="2.2" fill="none" />
            <text
              x="23"
              y="26.5"
              textAnchor="middle"
              fill="currentColor"
              fontSize="10.5"
              fontWeight="700"
              fontFamily="Inter, sans-serif"
            >
              acam
            </text>
          </svg>
        </div>
      );

    case 'acdam':
      return (
        <div className="flex flex-col items-center opacity-65 transition-opacity duration-200 hover:opacity-100">
          <span className="text-xs font-semibold tracking-[0.26em] text-zinc-200">ACDAM</span>
          <svg viewBox="0 0 88 16" className="mt-0.5 h-3.5 w-20" aria-hidden="true">
            <path
              d="M2 8C16 2 30 14 44 8C58 2 72 14 86 8"
              stroke="currentColor"
              strokeWidth="1.6"
              fill="none"
            />
            <path
              d="M2 12C16 6 30 18 44 12C58 6 72 18 86 12"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="none"
              opacity="0.65"
            />
          </svg>
        </div>
      );

    case 'acum':
      return (
        <div className="flex items-center opacity-65 transition-opacity duration-200 hover:opacity-100">
          <svg viewBox="0 0 44 44" className="h-9 w-9" aria-hidden="true">
            <rect
              x="4"
              y="4"
              width="36"
              height="36"
              rx="4"
              stroke="currentColor"
              strokeWidth="2"
              fill="none"
            />
            <circle cx="22" cy="18" r="8" stroke="currentColor" strokeWidth="2" fill="none" />
            <circle cx="22" cy="18" r="3" fill="currentColor" />
            <text
              x="22"
              y="36"
              textAnchor="middle"
              fill="currentColor"
              fontSize="8.2"
              fontWeight="800"
              letterSpacing="0.8"
              fontFamily="Inter, sans-serif"
            >
              ACUM
            </text>
          </svg>
        </div>
      );

    case 'agadu':
      return (
        <div className="flex items-center opacity-65 transition-opacity duration-200 hover:opacity-100">
          <svg viewBox="0 0 44 44" className="h-9 w-9" aria-hidden="true">
            <path
              d="M11 8H33V24C33 31 22 37 22 37C22 37 11 31 11 24V8Z"
              stroke="currentColor"
              strokeWidth="2.2"
              fill="none"
            />
            <path d="M16 17H28M16 22H28M22 13V28" stroke="currentColor" strokeWidth="2" />
          </svg>
        </div>
      );

    case 'akm':
      return (
        <div className="opacity-65 transition-opacity duration-200 hover:opacity-100">
          <span className="text-xl font-black italic tracking-tight text-zinc-200">akm</span>
        </div>
      );

    case 'albautor':
      return (
        <div className="opacity-65 transition-opacity duration-200 hover:opacity-100">
          <span className="font-serif text-base font-semibold tracking-wide text-zinc-200">
            Albautor
          </span>
        </div>
      );

    case 'amar':
      return (
        <div className="opacity-65 transition-opacity duration-200 hover:opacity-100">
          <span className="font-serif text-lg font-medium italic tracking-wide text-zinc-200">
            amar
          </span>
        </div>
      );

    default:
      return (
        <div className="flex items-center gap-2 opacity-65 transition-opacity duration-200 hover:opacity-100">
          <span className="text-sm font-extrabold tracking-[0.14em] text-zinc-200">{name}</span>
        </div>
      );
  }
}

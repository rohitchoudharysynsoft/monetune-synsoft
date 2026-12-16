interface MonetunesMarkProps {
  className?: string;
}

/**
 * Monetunes signature bold musical-note emblem with outer arc and hollow note head.
 * Scales crisply from 20px (footer/navbar/modal) to 84px+ (hero center hub).
 */
export function MonetunesMark({ className = 'h-7 w-7' }: MonetunesMarkProps) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M5.6 15.8A16 16 0 1 1 19.6 35.9"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
      />
      <circle
        cx="10"
        cy="29"
        r="6.4"
        stroke="currentColor"
        strokeWidth="4.6"
      />
      <path
        d="M16.4 28.8V15A1.2 1.2 0 0 1 17.6 13.8H19A9.6 9.6 0 0 1 25.8 25.2"
        stroke="currentColor"
        strokeWidth="4.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

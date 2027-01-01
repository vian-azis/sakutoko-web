export function LogoMark({ size = 34 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-hidden="true"
    >
      <rect width="64" height="64" rx="16" fill="var(--brand)" />
      <path
        d="M16.5 22.5 C15.2 22.5 14.4 21.1 15.1 20 L18.9 14.4 C19.5 13.5 20.5 13 21.6 13 H42.4 C43.5 13 44.5 13.5 45.1 14.4 L48.9 20 C49.6 21.1 48.8 22.5 47.5 22.5 Z"
        fill="var(--brand-ink)"
        fillOpacity="0.82"
      />
      <path
        d="M16 29.5 C16 27.8 17.3 26.5 19 26.5 H45 C46.7 26.5 48 27.8 48 29.5 V39.2 C48 41.8 46.7 44.2 44.5 45.6 L34.2 51.4 C32.8 52.2 31.2 52.2 29.8 51.4 L19.5 45.6 C17.3 44.2 16 41.8 16 39.2 Z"
        fill="var(--brand-ink)"
      />
      <rect x="24" y="33.2" width="16" height="3.2" rx="1.6" fill="var(--brand)" />
    </svg>
  );
}

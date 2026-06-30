import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export const BeachUmbrellaIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
    <path d="M3 11a9 9 0 0 1 18 0H3z" />
    <path d="M12 11v8a2 2 0 0 0 4 0" />
    <path d="M8 11c0 1.5-1 2.5-2.5 2.5S3 12.5 3 11M13 11c0 1.5-1 2.5-2.5 2.5S8 12.5 8 11m5 0c0 1.5 1 2.5 2.5 2.5S18 12.5 18 11" />
  </svg>
);

export const MansionIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" {...props}>
    <path d="M3 21h18" />
    <path d="M5 21V9l7-4 7 4v12" />
    <path d="M9 21v-5h6v5" />
    <path d="M8 10h.01M12 10h.01M16 10h.01" />
  </svg>
);

export const TrendingFireIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12.7 2.2c.3 2.1-.4 3.8-2.2 5.3-1.7 1.4-2.7 2.8-2.7 4.7A4.2 4.2 0 0 0 12 16.4c2.5 0 4.4-2 4.4-4.5 0-1.8-.8-3.2-2.4-4.7-1.2-1.2-1.8-2.5-1.3-5z" />
    <path d="M10.8 14.8c.5 1 .4 2-.3 3-.7.9-.9 1.5-.9 2.2a2.4 2.4 0 0 0 4.8 0c0-.9-.4-1.7-1.3-2.8-.6-.7-1-1.5-.7-2.4-.8.2-1.2.4-1.6 1z" />
  </svg>
);

import type { SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement>;

export const StarIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 3.8l2.6 5.4 6 .9-4.3 4.2 1 6-5.3-2.8-5.3 2.8 1-6L3.4 10l6-.9L12 3.8z" />
  </svg>
);

export const HeartIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true" {...props}>
    <path d="M20.8 8.7c0 4.8-4.3 7.8-8.8 11.5-4.6-3.7-8.8-6.7-8.8-11.5C3.2 5.5 5.7 3 8.9 3c1.9 0 3.4.8 4.1 2.2A4.7 4.7 0 0 1 17.1 3c3.2 0 5.7 2.5 5.7 5.7z" />
  </svg>
);

export const ChevronLeftIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
    <path d="M14.5 5 7.5 12l7 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronRightIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true" {...props}>
    <path d="m9.5 5 7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

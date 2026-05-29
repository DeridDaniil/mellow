import type { SVGProps } from "react";

/**
 * Neutral brand mark for Mellow — two stacked wave lines suggesting calm flow.
 * Used as the main logo and favicon. Stays brand-agnostic (no fish, no faces);
 * the fish line-art continues to appear only as a decorative element elsewhere.
 */
export function MellowMark({
  className,
  ...props
}: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M3 9c2-2.6 4-2.6 6 0s4 2.6 6 0 4-2.6 6 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 15c2-2.6 4-2.6 6 0s4 2.6 6 0 4-2.6 6 0"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

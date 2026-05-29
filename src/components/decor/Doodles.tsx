import type { SVGProps } from "react";

/**
 * Simple line-art decorative elements used as a subtle flow / rhythm metaphor.
 * Everything draws with `currentColor` so colour is controlled with `text-*`.
 * All pieces are aria-hidden — they are purely decorative.
 */

type DoodleProps = SVGProps<SVGSVGElement>;

export function Fish({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 56 34"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M5 17C11 6 31 4 41 13c2.2 2 3.6 4 4.4 4s2.6-2 4.6-3.4c-.3 2.4-.3 4.4 0 6.8-2-1.4-3.8-3.4-4.6-3.4s-2.2 2-4.4 4C31 30 11 28 5 17Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M18 11.5c2.5 3.6 2.5 8 0 11.5"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="13" cy="15" r="1.7" fill="currentColor" />
    </svg>
  );
}

export function Cloud({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 90 48"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M22 42c-9 0-16-6.5-16-15 0-7.7 6-14 13.6-14.8C22 5.7 28.7 1 36.5 1 45.6 1 53 7.4 54.4 16c.8-.2 1.7-.3 2.6-.3 7 0 12.5 5.4 12.5 12.2 0 .7-.1 1.4-.2 2C76 31 84 35.7 84 42H22Z"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Bubbles({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 28 60"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <circle cx="9" cy="50" r="5" stroke="currentColor" strokeWidth="2" />
      <circle cx="18" cy="33" r="3.6" stroke="currentColor" strokeWidth="2" />
      <circle cx="10" cy="18" r="2.6" stroke="currentColor" strokeWidth="2" />
      <circle cx="17" cy="7" r="1.8" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

export function Squiggle({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 120 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M2 12c8-12 16 12 24 0s16-12 24 0 16 12 24 0 16-12 24 0 14 9 18 6"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Sparkle({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M12 1c.8 6 4 9.2 10 10-6 .8-9.2 4-10 10-.8-6-4-9.2-10-10C8 10.2 11.2 7 12 1Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Small leaf / breath mark used near "gentle" copy. */
export function Leaf({ className, ...props }: DoodleProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      {...props}
    >
      <path
        d="M21 3C9 3 3 9 3 21c0-6 4-9 9-10-3 3-4 6-4 10 12 0 16-8 13-18Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

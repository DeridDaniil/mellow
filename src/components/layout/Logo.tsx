import { Link } from "react-router-dom";
import { MellowMark } from "./MellowMark";

export function Logo({ className = "" }: { className?: string }) {
  return (
    <Link
      to="/"
      aria-label="Mellow — home"
      className={`group inline-flex items-center gap-2.5 ${className}`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl border-2 border-ink bg-accent shadow-offset-xs transition-transform duration-200 group-hover:-rotate-6">
        <MellowMark className="h-5 w-5 text-ink" />
      </span>
      <span className="font-display text-2xl font-extrabold tracking-tight">
        Mellow
      </span>
    </Link>
  );
}

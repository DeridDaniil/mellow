import { Link } from "react-router-dom";
import { Fish } from "../components/decor/Doodles";
import { ArrowRight } from "../components/ui/Icons";

export function NotFound() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-cloud to-paper">
      <div className="pointer-events-none absolute inset-0 bg-dots opacity-60" />
      <div className="container-mellow relative flex min-h-[70vh] flex-col items-center justify-center py-20 text-center">
        <Fish className="h-12 w-20 animate-swim text-accent-deep" />
        <p className="mt-6 font-display text-7xl font-extrabold tracking-tight">
          404
        </p>
        <h1 className="mt-3 font-display text-2xl font-extrabold sm:text-3xl">
          This page drifted off.
        </h1>
        <p className="mt-3 max-w-md text-charcoal/80">
          The page you're looking for isn't here — let's get you back to a calmer
          place.
        </p>
        <Link to="/" className="btn-primary group mt-8">
          Back to home
          <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
        </Link>
      </div>
    </section>
  );
}

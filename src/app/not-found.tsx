import { ButtonLink } from "@/components/ui/button";

export default function NotFound() {
  return (
    <section className="section-shell">
      <div className="page-container max-w-xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-accent">404</p>
        <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
        <p className="mt-3 text-text-secondary">
          The page you requested is not part of this portfolio.
        </p>
        <ButtonLink href="/" className="mt-6">
          Return home
        </ButtonLink>
      </div>
    </section>
  );
}

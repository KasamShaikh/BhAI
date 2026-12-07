import { ButtonLink } from "@/components/ui";

export default function NotFound() {
  return (
    <main id="main" className="flex min-h-screen items-center justify-center px-5 pb-16 pt-32 text-center">
      <div className="max-w-md">
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-brand-purple">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-brand-ink">
          That page isn&apos;t here.
        </h1>
        <p className="mt-4 text-brand-muted">
          The link may be old or mistyped. Head back and keep exploring.
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <ButtonLink href="/">Go home</ButtonLink>
          <ButtonLink href="/learn/" variant="secondary">
            Start learning
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}

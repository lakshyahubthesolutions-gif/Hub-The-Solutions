import PillButton from "./components/layouts/ui/PillButton";
import { site } from "./components/layouts/site";

export const metadata = {
  title: "Page not found | Hub The Solutions",
};

// Shown for every address that has no page (some of the services in the menu
// do not have theirs yet).
export default function NotFound() {
  return (
    <section className="relative grid min-h-svh place-items-center overflow-hidden px-5 py-32 text-center font-body text-ink antialiased">
      <div
        aria-hidden
        className="blob animate-drift pointer-events-none absolute -right-[20rem] -top-[16rem] h-[52rem] w-[52rem] [--blob:rgba(217,191,225,0.7)] [--drift-x:-50px] [--drift-y:40px] [--drift-time:16s]"
      />

      <div className="relative">
        <p
          aria-hidden
          className="outlined font-display text-[clamp(7rem,22vw,16rem)] font-semibold leading-none tracking-[-0.04em]"
        >
          404
        </p>
        <h1 className="mt-2 font-display text-[clamp(1.9rem,4vw,3.2rem)] font-medium leading-tight tracking-[-0.035em]">
          This page is <span className="text-orchid">not here yet.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-ink-soft sm:text-lg">
          The address may be wrong, or the page is still being built.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <PillButton href="/">Back to home</PillButton>
          <PillButton href={site.contactPage} variant="ghost">
            Contact us
          </PillButton>
        </div>
      </div>
    </section>
  );
}

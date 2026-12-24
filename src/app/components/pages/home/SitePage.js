import { Suspense } from 'react'
import HomeShell, { SectionReady } from './HomeShell'

/* Every page of the site is built the same way: a hero that stays pinned to
   the screen, and below it a light "sheet" with the sections, which slides up
   over the hero.

   hero      the hero element. It is deliberately NOT inside a <Suspense>: it
             has to be part of the very first paint.
   sections  the components below the hero, in page order. Each one has to
             return exactly one element, or SectionReady does not line up. */
export default function SitePage({ hero, sections }) {
  return (
    <HomeShell>
      {hero}

      {/* -mt-[100svh]: the sheet starts one screen early, so it covers the
          hero while that is still pinned.
          The two *: classes: a section is only laid out and painted while it
          is on or near the screen, the browser skips it the rest of the time.
          A skipped section uses the height stored on it. 100svh is only the
          first guess, HomeShell.js stores the real one. Note that this clips
          a section's content to the section's own box. */}
      <div
        data-sheet
        className="relative z-10 -mt-[100svh] bg-mist *:[content-visibility:auto] *:[contain-intrinsic-block-size:auto_100svh]"
      >
        {/* Each section sits in its own <Suspense>. None of them ever shows a
            loading state: the boundary tells React that it may make the
            section interactive on its own, in a separate small step, instead
            of doing the whole page in one long one. The server also sends
            each wrapped section separately and slots it in a moment after
            the first paint, which is why the hero stays outside.
            SectionReady draws nothing: it tells HomeShell when React has
            finished with that section, so its height can be stored. */}
        {sections.map((Section, index) => (
          <Suspense key={index}>
            <Section />
            <SectionReady index={index} />
          </Suspense>
        ))}
      </div>
    </HomeShell>
  )
}

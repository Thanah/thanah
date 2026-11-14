// `sizes` values shared by the components and vite.config.ts, which preloads
// the same images so the browser finds them before the JS runs.

/** The hero headshot is w-64 / sm:w-72 / md:w-80. */
export const HEADSHOT_SIZES = '(min-width: 768px) 320px, (min-width: 640px) 288px, 256px'

/** Backdrop photos sit under a veil, so phones get a lighter file than their
 *  screen density would pick; the veil hides the difference. */
export const BACKDROP_SIZES = '(min-width: 1024px) 100vw, 60vw'

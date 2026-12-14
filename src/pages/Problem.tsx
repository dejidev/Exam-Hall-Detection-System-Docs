import { site } from '../site'

/** Shown if a page fails to load, usually after a lost connection or a new release. */
export function Problem() {
  return (
    <main className="shell py-[clamp(4rem,10vw,9rem)]">
      <title>{`Something went wrong | ${site.name}`}</title>
      <h1 className="text-display font-bold">This page didn't load</h1>
      <p className="mt-6 text-lead text-soft">Check your connection, then try again.</p>
      <button type="button" onClick={() => location.reload()} className="mt-8 min-h-12 rounded-full bg-ink px-6 font-medium text-white transition-colors duration-300 hover:bg-pen">
        Reload the page
      </button>
    </main>
  )
}

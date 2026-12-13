import { site } from '../site'

/** Placeholder until the page's own build step. */
export function Upcoming({ title, summary }: { title: string; summary: string }) {
  return (
    <section className="shell py-[clamp(4rem,10vw,9rem)]">
      <title>{`${title} | ${site.name}`}</title>
      <h1 className="text-display font-bold">{title}</h1>
      <p className="mt-6 max-w-[50ch] text-lead text-soft">{summary}</p>
      <p className="mt-10 font-medium">This page is being built.</p>
    </section>
  )
}

import { Link } from 'react-router'
import { site } from '../site'

export function NotFound() {
  return (
    <section className="shell py-[clamp(4rem,10vw,9rem)]">
      <title>{`Page not found | ${site.name}`}</title>
      <h1 className="text-display font-bold">Page not found</h1>
      <p className="mt-6 text-lead text-soft">The link may be old or mistyped.</p>
      <Link to="/" className="mt-8 inline-flex min-h-11 items-center font-medium text-pen underline underline-offset-4">Go to the home page</Link>
    </section>
  )
}

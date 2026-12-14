import { PageMeta } from '../components/PageMeta'
import { Link } from 'react-router'

export function NotFound() {
  return (
    <section className="shell py-[clamp(4rem,10vw,9rem)]">
      <PageMeta title="Page not found" description="This page does not exist." />
      <h1 className="text-display font-bold">Page not found</h1>
      <p className="mt-6 text-lead text-soft">The link may be old or mistyped.</p>
      <Link to="/" className="mt-8 inline-flex min-h-11 items-center font-medium text-pen underline underline-offset-4">Go to the home page</Link>
    </section>
  )
}

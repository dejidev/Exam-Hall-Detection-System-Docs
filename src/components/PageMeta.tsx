import { site } from '../site'

/** React moves these into the document head. */
export function PageMeta({ title, description }: { title?: string; description: string }) {
  return (
    <>
      <title>{title ? `${title} | ${site.name}` : site.name}</title>
      <meta name="description" content={description} />
    </>
  )
}

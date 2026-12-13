import { Link } from 'react-router'
import { Bubble } from './Bubble'
import { SectionTitle } from './SectionTitle'
import { site } from '../site'

const links = [
  { to: '/demo', label: 'Demo', text: 'Change the rules and see what gets flagged' },
  { to: '/case-study', label: 'Case study', text: 'The decisions, the mistakes and the full results' },
  { to: '/docs', label: 'Docs', text: 'Set it up and run an exam on your own computer' },
  { to: site.repo, label: 'GitHub', text: 'Read the Python source code' },
]

export function Explore({ title = 'Take a closer look', without }: { title?: string; without?: string }) {
  return (
    <section className="shell py-[clamp(4.5rem,9vw,8rem)]">
      <SectionTitle>{title}</SectionTitle>
      <ul className="mt-10 border-b border-rule">
        {links.filter(({ to }) => to !== without).map(({ to, label, text }) => (
          <li key={to} className="border-t border-rule">
            <Link to={to} className="group grid grid-cols-[auto_1fr] items-center gap-x-5 gap-y-1 py-6 transition-colors duration-300 hover:text-pen md:grid-cols-[auto_1fr_1.2fr]">
              <Bubble className="group-hover:border-pen group-hover:bg-pen" />
              <span className="text-3xl font-bold tracking-tight">{label}</span>
              <span className="col-start-2 text-lg md:col-start-3">{text}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

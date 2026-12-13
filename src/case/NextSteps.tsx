import { SectionTitle } from '../components/SectionTitle'

const steps = [
  { title: 'Wait a little longer', text: 'Confirming over six seconds instead of four should remove some of the false alarms. It needs testing.' },
  { title: 'Measure more people', text: 'The limits come from five people in one room. They need a larger, more varied group and several venues.' },
  { title: 'Compare it with invigilators', text: 'I designed a side-by-side test against human invigilators, but have not run it yet.' },
  { title: 'Fill a hall with cameras', text: 'Nine cameras is only a calculated maximum. It needs testing with live cameras running together.' },
  { title: 'Add a login', text: 'Anyone who can reach it on the network can watch the cameras, so for now it belongs on an isolated one.' },
]

export function NextSteps() {
  return (
    <section className="bg-pen text-white">
      <div className="shell grid gap-x-20 gap-y-12 py-[clamp(4.5rem,9vw,8rem)] lg:grid-cols-[1fr_1.4fr]">
        <div>
          <SectionTitle>What comes next</SectionTitle>
          <p className="mt-6 max-w-[36ch] text-lead">It works, but it isn't ready for a real exam until these are done.</p>
        </div>
        <ul className="border-b border-white/30">
          {steps.map(({ title, text }) => (
            <li key={title} className="border-t border-white/30 py-6">
              <h3 className="text-2xl font-bold tracking-tight">{title}</h3>
              <p className="mt-1.5 max-w-[56ch] text-lg">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

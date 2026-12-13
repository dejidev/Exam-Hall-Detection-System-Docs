import { SectionTitle } from '../components/SectionTitle'

const columns = [
  {
    title: 'What it protects',
    points: ['Students are only numbers. There is no face recognition.', 'Video is processed and stored on the same computer.', 'Live video is only saved as evidence during an exam session.'],
  },
  {
    title: "What it can't do yet",
    points: ['It has no login, so it belongs on an isolated network.', "It can't see hidden items or a blocked face.", "It hasn't been compared with human invigilators."],
  },
]

export function Limits() {
  return (
    <section className="bg-ink text-white">
      <div className="shell py-[clamp(4.5rem,9vw,8rem)]">
        <SectionTitle>It gives evidence, never a verdict</SectionTitle>
        <div className="mt-14 grid gap-x-20 gap-y-12 md:grid-cols-2">
          {columns.map(({ title, points }) => (
            <div key={title}>
              <h3 className="text-xl font-bold text-pink">{title}</h3>
              <ul className="mt-4">
                {points.map((point) => (
                  <li key={point} className="border-t border-white/20 py-4 text-lg">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

import { SectionTitle } from '../components/SectionTitle'

const choices = [
  {
    job: 'Finding people and phones',
    pick: 'YOLO12, small version',
    why: 'A phone is the smallest thing it must find, so accuracy on small objects came first. That could have cost speed, but on my computer it averaged 317 ms, against 380 ms for the even smaller nano version.',
    passed: 'YOLOv4-tiny is weak on small objects. Faster R-CNN is too slow without a graphics card.',
  },
  {
    job: 'Following each student',
    pick: 'ByteTrack',
    why: 'It copes well when people partly hide each other, which is normal in a packed row. It follows movement rather than appearance, so it never stores what anyone looks like.',
    passed: 'DeepSORT adds a second AI model that has to run for every person.',
  },
  {
    job: 'Reading faces',
    pick: 'MediaPipe, one student at a time',
    why: 'It returns one face per image here, so a full hall would give one result and ignore everyone else. Cropping each student first means each one is checked.',
    passed: 'Many earlier proctoring projects only handle one person in view.',
  },
]

export function Choices() {
  return (
    <section className="border-t border-rule">
      <div className="shell py-[clamp(4.5rem,9vw,8rem)]">
        <SectionTitle>Three tools, chosen for a crowded room</SectionTitle>
        <div className="mt-12 border-b border-rule">
          {choices.map(({ job, pick, why, passed }) => (
            <div key={pick} className="grid gap-x-12 gap-y-4 border-t border-rule py-8 lg:grid-cols-[1fr_1.5fr_1fr]">
              <div>
                <p className="text-soft">{job}</p>
                <h3 className="mt-1 text-2xl font-bold tracking-tight">{pick}</h3>
              </div>
              <p className="max-w-[56ch] text-lg">{why}</p>
              <p className="max-w-[44ch] text-soft">
                <span className="block font-medium text-ink">Alternatives</span>
                {passed}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

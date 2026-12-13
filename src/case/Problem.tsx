import { SectionTitle } from '../components/SectionTitle'

const mark = 'h-[clamp(0.7rem,1.6vw,1.15rem)] rounded-full'

export function Problem() {
  return (
    <section className="shell grid gap-x-20 gap-y-12 py-[clamp(4.5rem,9vw,8rem)] lg:grid-cols-2 lg:items-center">
      <div>
        <SectionTitle>One invigilator can't watch fifty students</SectionTitle>
        <div className="mt-6 max-w-[54ch] space-y-5 text-lg">
          <p>In large Nigerian universities there are often more than fifty students to each invigilator. Attention fades after the first hour, and most exams last two or three.</p>
          <p>Even when someone is caught, a spoken report is easy to dispute. There is usually nothing to look at again.</p>
          <p>Online proctoring tools don't fit either. They cost too much, need a steady connection, and send students' faces to another company.</p>
        </div>
        <p className="mt-8 max-w-[40ch] text-lead font-bold">So I set three limits: one ordinary computer, no cloud, and evidence a person can review.</p>
      </div>
      <figure className="bg-blush p-[clamp(1.5rem,4vw,3.5rem)]">
        <div aria-hidden="true" className="grid grid-cols-10 gap-x-[2.5%] gap-y-4">
          {Array.from({ length: 50 }, (_, index) => (
            <span key={index} className={`border-2 border-mark ${mark}`} />
          ))}
          <span className={`mt-6 bg-ink ${mark}`} />
        </div>
        <figcaption className="mt-5 font-medium">Fifty students, one invigilator</figcaption>
      </figure>
    </section>
  )
}

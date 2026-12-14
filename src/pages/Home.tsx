import { PageMeta } from '../components/PageMeta'
import { Hero } from '../components/Hero'
import { Explore } from '../components/Explore'
import { HowItWorks } from '../home/HowItWorks'
import { Limits } from '../home/Limits'
import { Results } from '../home/Results'
import { Speed } from '../home/Speed'

export function Home() {
  return (
    <>
      <PageMeta description="A final year project that helps invigilate in-person exams. It flags phones, turned heads and talking on one ordinary computer, then saves evidence for a person to judge." />
      <Hero />
      <HowItWorks />
      <Speed />
      <Results />
      <Limits />
      <Explore />
    </>
  )
}

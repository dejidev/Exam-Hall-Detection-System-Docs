import { Hero } from '../components/Hero'
import { Explore } from '../components/Explore'
import { HowItWorks } from '../home/HowItWorks'
import { Limits } from '../home/Limits'
import { Results } from '../home/Results'
import { Speed } from '../home/Speed'
import { site } from '../site'

export function Home() {
  return (
    <>
      <title>{site.name}</title>
      <Hero />
      <HowItWorks />
      <Speed />
      <Results />
      <Limits />
      <Explore />
    </>
  )
}

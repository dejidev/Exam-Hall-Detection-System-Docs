import { PageMeta } from '../components/PageMeta'
import { Calibration } from '../case/Calibration'
import { Choices } from '../case/Choices'
import { FullResults } from '../case/FullResults'
import { HeadMethod } from '../case/HeadMethod'
import { HiddenBugs } from '../case/HiddenBugs'
import { NextSteps } from '../case/NextSteps'
import { Opening } from '../case/Opening'
import { Problem } from '../case/Problem'
import { Explore } from '../components/Explore'

export function CaseStudy() {
  return (
    <>
      <PageMeta title="Case study" description="How an AI exam monitor was designed, the mistakes found along the way, and how well it works." />
      <Opening />
      <Problem />
      <Choices />
      <HeadMethod />
      <Calibration />
      <HiddenBugs />
      <FullResults />
      <NextSteps />
      <Explore title="See it for yourself" without="/case-study" />
    </>
  )
}

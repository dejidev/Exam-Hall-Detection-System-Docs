import { Calibration } from '../case/Calibration'
import { Choices } from '../case/Choices'
import { FullResults } from '../case/FullResults'
import { HeadMethod } from '../case/HeadMethod'
import { HiddenBugs } from '../case/HiddenBugs'
import { NextSteps } from '../case/NextSteps'
import { Opening } from '../case/Opening'
import { Problem } from '../case/Problem'
import { Explore } from '../components/Explore'
import { site } from '../site'

export function CaseStudy() {
  return (
    <>
      <title>{`Case study | ${site.name}`}</title>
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

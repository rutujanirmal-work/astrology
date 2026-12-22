// Version 1, "Aaj ka Aasman": peacock night, gold leaf and kumkum red.
// Navbar and hero load up front; later sections download their code when the
// visitor scrolls near them. The chosen rashi and today's sky are shared.
import { lazy } from 'react'
import LazySection from '../common/components/LazySection'
import { SECTION_IDS } from '../common/constants/siteInfo'
import { useRashi } from '../common/hooks/useRashi'
import { useSky } from '../common/hooks/useSky'
import { useSmoothScroll } from '../common/hooks/useSmoothScroll'
import Footer from './components/Footer'
import HeroSky from './components/HeroSky'
import V1Navbar from './components/V1Navbar'

const BirthMoon = lazy(() => import('./components/BirthMoon'))
const Booking = lazy(() => import('./components/Booking'))
const CallSteps = lazy(() => import('./components/CallSteps'))
const Experts = lazy(() => import('./components/Experts'))
const Faq = lazy(() => import('./components/Faq'))
const Problems = lazy(() => import('./components/Problems'))
const Rashifal = lazy(() => import('./components/Rashifal'))

function LandingV1() {
  useSmoothScroll()
  const sky = useSky()
  const [rashi, setRashi] = useRashi()

  return (
    <>
      <V1Navbar />
      <main>
        <HeroSky sky={sky} rashi={rashi} onChoose={setRashi} />
        <LazySection id={SECTION_IDS.birth} margin="200px 0px" space="birth min-h-[1180px] lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
          <BirthMoon onChoose={setRashi} />
        </LazySection>
        <LazySection id={SECTION_IDS.rashifal} margin="400px 0px" space="night min-h-[800px] lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
          <Rashifal sky={sky} rashi={rashi} onChoose={setRashi} />
        </LazySection>
        <LazySection id={SECTION_IDS.services} margin="400px 0px" space="problems min-h-[1066px] lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
          <Problems />
        </LazySection>
        <LazySection id={SECTION_IDS.experts} margin="400px 0px" space="experts min-h-[980px] lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
          <Experts />
        </LazySection>
        <LazySection id={SECTION_IDS.call} margin="400px 0px" space="call min-h-[1441px] lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
          <CallSteps />
        </LazySection>
        <LazySection id={SECTION_IDS.book} margin="400px 0px" space="booking min-h-[75.6rem] lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
          <Booking />
        </LazySection>
        <LazySection id={SECTION_IDS.faq} margin="400px 0px" space="faq min-h-[57.5rem] lg:h-svh lg:max-h-[940px] lg:min-h-[590px]">
          <Faq />
        </LazySection>
      </main>
      <Footer sky={sky} />
    </>
  )
}

export default LandingV1

import FaqSection from '../components/sections/FaqSection'
import FinalCta from '../components/sections/FinalCta'
import FeaturesSection from '../components/websites/FeaturesSection'
import OrmaLine from '../components/websites/OrmaLine'
import PillarsGrid from '../components/websites/PillarsGrid'
import ProcessSteps from '../components/websites/ProcessSteps'
import WebsitesHero from '../components/websites/WebsitesHero'
import WorksSection from '../components/websites/WorksSection'
import { SITES } from '../config/site'
import { CONTACT, FAQ } from '../data/websites'
import { useSeo } from '../hooks/useSeo'

export default function WebsitesPage() {
  useSeo('/websites')

  return (
    <>
      <WebsitesHero />
      <WorksSection />
      <PillarsGrid />
      <FeaturesSection />
      <ProcessSteps />
      <FaqSection {...FAQ} />
      <FinalCta site={SITES.websites} title={CONTACT.title} body={CONTACT.body} />
      <OrmaLine />
    </>
  )
}

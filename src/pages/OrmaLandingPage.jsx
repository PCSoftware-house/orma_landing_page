import FeatureGrid from '../components/features/FeatureGrid'
import HeroSection from '../components/hero/HeroSection'
import ClientsSection from '../components/orma/ClientsSection'
import SyncFlow from '../components/orma/SyncFlow'
import ComparisonSection from '../components/sections/ComparisonSection'
import FaqSection from '../components/sections/FaqSection'
import FinalCta from '../components/sections/FinalCta'
import { SavingsSection } from '../components/sections/ROIWidget'
import { SITES } from '../config/site'
import { useSeo } from '../hooks/useSeo'

export default function OrmaLandingPage() {
  useSeo('/orma')

  return (
    <>
      <HeroSection />
      <FeatureGrid />
      <SyncFlow />
      <ComparisonSection />
      <SavingsSection />
      <ClientsSection />
      <FaqSection />
      <FinalCta site={SITES.orma} />
    </>
  )
}

import Nav from '@/components/nav'
import Hero from '@/components/hero'
import Comparison from '@/components/comparison'
import Stats from '@/components/stats'
import JoppeIntro from '@/components/joppe-intro'
import SystemPreview from '@/components/system-preview'
import HowItWorks from '@/components/how-it-works'
import Pricing from '@/components/pricing'
import FAQ from '@/components/faq'
import FinalCTA from '@/components/final-cta'
import Footer from '@/components/footer'

export default function Home() {
  return (
    <main className="relative bg-surface-0 overflow-x-hidden">
      <Nav />
      <Hero />
      <Comparison />
      <Stats />
      <JoppeIntro />
      <SystemPreview />
      <HowItWorks />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </main>
  )
}

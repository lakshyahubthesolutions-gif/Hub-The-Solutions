import SitePage from './SitePage'
import Hero from './Hero'
import MarqueeBand from './MarqueeBand'
import Whoweare from './Whoweare'
import ServicesSection from './ServicesSection'
import Process from './Process'
import FeaturedWork from './FeaturedWork'
import WhyChooseUs from './WhyChooseUs'
import OurTechStack from './OurTechStack'
import Testimonials from './Testimonials'
import Faq from './Faq'
import RTGS from './RTGS'
import ContactSection from './ContactSection'

// Sections below the hero, in page order. All the text is in ./data.js.
const SECTIONS = [
  MarqueeBand,
  Whoweare,
  ServicesSection,
  Process,
  FeaturedWork,
  WhyChooseUs,
  OurTechStack,
  Testimonials,
  Faq,
  RTGS,
  ContactSection,
]

export default function Page() {
  return <SitePage hero={<Hero />} sections={SECTIONS} />
}

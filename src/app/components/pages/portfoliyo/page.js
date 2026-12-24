import SitePage from '../home/SitePage'
import RTGS from '../home/RTGS'
import PortfoliyoHero from './PortfoliyoHero'
import Portfoliyoproject from './Portfoliyoproject'
import PortfolioMarquee from './PortfolioMarquee'
import PortfolioGrid from './PortfolioGrid'

export const metadata = {
  title: 'Portfolio | Hub The Solutions',
  description:
    'A look at the websites, apps and platforms Hub The Solutions has designed and built.',
}

// The closing block from the home page. Its second button normally opens
// this very page, so here it goes to the about page instead.
function Closing() {
  return <RTGS secondLabel="About us" secondHref="/components/pages/about" />
}

// Sections below the hero, in page order. All the text is in ./data.js.
const SECTIONS = [
  Portfoliyoproject,  // featured projects: cards that stack on top of each other
  PortfolioMarquee,   // ticker with the kinds of work
  PortfolioGrid,      // the other projects, in two columns that move at different speeds
  Closing,            // "Let's build something amazing together"
]

export default function PortfolioPage() {
  return <SitePage hero={<PortfoliyoHero />} sections={SECTIONS} />
}

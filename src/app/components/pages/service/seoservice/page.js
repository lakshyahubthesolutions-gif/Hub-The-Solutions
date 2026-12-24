import SitePage from '../../home/SitePage'
import RTGS from '../../home/RTGS'
import SEOHero from './SEOHero'
import SEOIntro from './SEOIntro'
import SEOServices from './SEOService'
import SEOKeywords from './SEOKeywords'
import SEOKeywordResearch from './SEOKeywordResearch'
import SEOProcess from './SEOProcess'
import SEOReport from './SEOReport'

export const metadata = {
  title: 'SEO Services | Hub The Solutions',
  description:
    'Result-driven SEO services from Hub The Solutions: keyword research, on-page and technical SEO, and clear monthly reporting that grow your rankings and organic traffic.',
}

// Sections below the hero, in page order. All the text is in ./data.js.
const SECTIONS = [
  SEOIntro,            // four points: a highlight travels down the list
  SEOServices,         // "built to rank": pictures that wipe in one over the other
  SEOKeywords,         // rows of searches that slide sideways
  SEOKeywordResearch,  // the five SEO services: a grid that folds open
  SEOProcess,          // the five steps: a chart that slides sideways
  SEOReport,           // the monthly report builds itself
  RTGS,                // the closing block from the home page
]

export default function SEOServicePage() {
  return <SitePage hero={<SEOHero />} sections={SECTIONS} />
}

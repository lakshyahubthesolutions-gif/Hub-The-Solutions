import SitePage from '../../home/SitePage'
import RTGS from '../../home/RTGS'
import WebHero from './WebHero'
import Intro from './Intro'
import WebDevService from './WebDevService'
import WhyChooseUs from './WhyChooseUs'

export const metadata = {
  title: 'Web Development | Hub The Solutions',
  description:
    'Fast, scalable and responsive websites: web development services from Hub The Solutions.',
}

// Sections below the hero, in page order. All the text is in ./data.js.
const SECTIONS = [
  Intro,          // what we do, in one sentence
  WebDevService,  // the four things you get, each with a live picture
  WhyChooseUs,    // six reasons: photo strips that open one after another
  RTGS,           // the closing block from the home page
]

export default function WebDevelopmentPage() {
  return <SitePage hero={<WebHero />} sections={SECTIONS} />
}

import SitePage from '../home/SitePage'
import RTGS from '../home/RTGS'
import AboutHear from './AboutHear'
import Story from './Story'
import AboutNumbers from './AboutNumbers'
import AboutArchitecture from './AboutArchitecture'
import WMSpecial from './WMSpecial'
import HTSPromise from './HTSPromise'
import AboutServices from './AboutServices'

export const metadata = {
  title: 'About us | Hub The Solutions',
  description:
    'Hub The Solutions is a web development company that helps businesses grow through creative design, reliable engineering and modern technology.',
}

// Sections below the hero, in page order. All the text is in ./data.js.
const SECTIONS = [
  Story,
  AboutNumbers,
  AboutArchitecture,  // mission / vision / values
  WMSpecial,
  HTSPromise,
  AboutServices,
  RTGS,               // the closing block from the home page
]

export default function Page() {
  return <SitePage hero={<AboutHear />} sections={SECTIONS} />
}

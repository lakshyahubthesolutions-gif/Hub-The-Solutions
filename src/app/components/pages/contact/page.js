import SitePage from '../home/SitePage'
import ContactSection from '../home/ContactSection'
import ContactHero from './ContactHero'
import ContactMarquee from './ContactMarquee'
import ContactWays from './ContactWays'
import ContactMap from './ContactMap'

export const metadata = {
  title: 'Contact | Hub The Solutions',
  description:
    'Tell Hub The Solutions about your project: send a message, email, call or chat on WhatsApp. We reply within 24 hours.',
}

// The form from the home page. Here it is the first section, the one the
// hero's buttons jump to, so it gets its own number and id.
// scroll-mt-0: a jump has to bring it right to the top of the screen, so that
// it covers the hero.
function Message() {
  return <ContactSection index="01" id="message" className="scroll-mt-0" />
}

// Sections below the hero, in page order. All the text is in ./data.js.
const SECTIONS = [
  Message,         // the form
  ContactMarquee,  // ticker with reasons to write
  ContactWays,     // email, phone, WhatsApp and the map as four big rows
  ContactMap,      // the map, which opens as it scrolls in
]

export default function ContactPage() {
  return <SitePage hero={<ContactHero />} sections={SECTIONS} />
}

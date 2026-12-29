import { useEffect } from 'react'
import TopBar from './components/TopBar'
import SeasonalBanner from './components/SeasonalBanner'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Services from './components/Services'
import WhyChooseUs from './components/WhyChooseUs'
import Gallery from './components/Gallery'
import OurPromise from './components/OurPromise'
import Testimonials from './components/Testimonials'
import Recognition from './components/Recognition'
import VisitUs from './components/VisitUs'
import Footer from './components/Footer'
import pages from './routes'
import { startScrollReveal } from './scrollReveal'
import { CALENDLY_URL, openCalendly } from './calendly'
import { withBase } from './url'

function HomePage() {
  return (
    <>
      <TopBar />
      <SeasonalBanner />
      <Hero
        header={<Navbar />}
        image={withBase('/hero-activity-1920.webp')}
        imageSrcSet={`${withBase('/hero-activity-768.webp')} 768w, ${withBase('/hero-activity-1280.webp')} 1280w, ${withBase('/hero-activity-1920.webp')} 1920w`}
        imageAlt="Smiling caregiver helping two residents with a coloring activity at the table"
        heading="Trusted Care & Support for Your Loved Ones"
        subtext="Personalized assisted living in a warm, home-like setting, where every resident is known by name."
        ctaLabel="Call Now"
        ctaHref="tel:+12406103769"
        secondaryCtaLabel="Schedule a Visit"
        secondaryCtaHref={CALENDLY_URL}
        onSecondaryCtaClick={openCalendly}
      />
      <Stats />
      <About />
      <Services />
      <WhyChooseUs />
      <Gallery />
      <OurPromise />
      <Testimonials />
      <Recognition />
      <VisitUs />
    </>
  )
}

// `path` is passed in when prerendering; in the browser it comes from the URL, minus the deploy base.
function App({ path = window.location.pathname.slice(import.meta.env.BASE_URL.length - 1) }) {
  const Page = pages[path.replace(/\/$/, '')] ?? HomePage

  // Sections render after the browser's initial jump, so scroll to "/#about"-style links once mounted.
  useEffect(() => startScrollReveal(), [])

  useEffect(() => {
    if (window.location.hash) {
      // Not querySelector: it throws on hashes that aren't valid selectors (e.g. "#/x"), which blanks the page.
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView()
    }
  }, [])

  return (
    <>
      {Page !== HomePage && <Navbar />}
      <main>
        <Page />
      </main>
      <Footer />
    </>
  )
}

export default App

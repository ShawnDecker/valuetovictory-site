import SiteLayout from './layout/SiteLayout';
import Hero from './sections/Hero';
import About from './sections/About';
import Book from './sections/Book';
import Services from './sections/Services';
import CoachingPrices from './sections/CoachingPrices';
import AISkills from './sections/AISkills';
import VideoDesign from './sections/VideoDesign';
import DesignSamples from './sections/DesignSamples';
import Transformation from './sections/Transformation';
import Subscriptions from './sections/Subscriptions';
import Resources from './sections/Resources';
import Products from './sections/Products';
import StartBlock from './sections/StartBlock';
import Doorways from './sections/Doorways';
import WelcomePopup from './sections/WelcomePopup';
import type { ReactElement } from 'react';
import type { PageKey } from './lib/site-pages';

// Shawn 2026-12-19: the long one-page site is split into a short home page and one page per topic.
// Each HTML entry (index.html, about/index.html, ...) sets <body data-page="..."> and this picks the page.
//
// Template sections with fabricated content are intentionally NOT rendered until the
// marketing-page rebuild replaces them with REAL content:
//   SuccessStories + Testimonials — fabricated endorsements + "98%/5,000+" stats
//   Blog          — fake posts
//   Pricing       — duplicate fake card-collection checkout + wrong prices + false money-back
//   Challenges    — fake "redirect to purchase" alert
//   FAQ           — wrong prices/tiers + false 14-day money-back + placeholder email

const PAGE_SECTIONS: Record<PageKey, () => ReactElement> = {
  home: () => (
    <>
      <Hero />
      <StartBlock variant="top" page="home" />
      <Doorways />
    </>
  ),
  about: () => (
    <>
      <About />
      <Transformation />
    </>
  ),
  books: () => <Book />,
  coaching: () => (
    <>
      <Services />
      <CoachingPrices />
    </>
  ),
  business: () => (
    <>
      <AISkills />
      <VideoDesign />
      <DesignSamples />
    </>
  ),
  memberships: () => (
    <>
      <Subscriptions />
      <Products />
      {/* Free tools sit under the products (Shawn 12-19). */}
      <Resources />
    </>
  ),
};

function App({ page }: { page: PageKey }) {
  const Sections = PAGE_SECTIONS[page];
  return (
    <>
      <SiteLayout page={page}>
        <Sections />
      </SiteLayout>
      {page === 'home' && <WelcomePopup />}
    </>
  );
}

export default App;

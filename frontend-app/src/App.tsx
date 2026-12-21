import SiteLayout from './layout/SiteLayout';
import Hero from './sections/Hero';
import About from './sections/About';
import Book from './sections/Book';
import Services from './sections/Services';
import CoachingFAQ from './sections/CoachingFAQ';
import CoachingPrices from './sections/CoachingPrices';
import CoachingHero from './sections/CoachingHero';
import MembershipCompact from './sections/MembershipCompact';
import AISkills from './sections/AISkills';
import VideoDesign from './sections/VideoDesign';
import WebsiteDesign from './sections/WebsiteDesign';
import Transformation from './sections/Transformation';
import Subscriptions from './sections/Subscriptions';
import Shop from './sections/Shop';
import Resources from './sections/Resources';
import Products from './sections/Products';
import StartBlock from './sections/StartBlock';
import Doorways from './sections/Doorways';
import BooksBar from './sections/BooksBar';
import WelcomePopup from './sections/WelcomePopup';
import RelatedArticles from './sections/RelatedArticles';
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
      {/* Small books bar between the free-start cards and The Story (Shawn 12-19). */}
      <BooksBar />
      {/* About lives on the home page (Shawn 12-19: "put home and about together"). */}
      <About />
      <Transformation />
      <Doorways />
    </>
  ),
  books: () => (
    <>
      <Book />
      <RelatedArticles page="books" />
    </>
  ),
  // Coaching first, membership smaller underneath (the reverse of /memberships). Shawn 12-19.
  coaching: () => (
    <>
      <CoachingHero />
      <CoachingPrices />
      <Services />
      <CoachingFAQ />
      <MembershipCompact />
      <RelatedArticles page="coaching" />
    </>
  ),
  business: () => (
    <>
      <AISkills />
      <WebsiteDesign />
      <VideoDesign />
      <RelatedArticles page="business" />
    </>
  ),
  memberships: () => (
    <>
      <Subscriptions />
      {/* Coaching rates right under the plans (Shawn 12-19: "membership, and below that coaching rates"). */}
      <CoachingPrices />
      <Products />
      {/* Free tools sit under the products (Shawn 12-19). */}
      <Resources />
    </>
  ),
  // One page to pick several things and pay once (Shawn 12-21: "a sale page funnel that allows for multiple items").
  shop: () => <Shop />,
};

// Pages whose first section opens with an h2: give them one h1 (screen readers + search engines; Bing flags a missing h1).
const PAGE_H1: Partial<Record<PageKey, string>> = {
  books: 'Books by Shawn E. Decker',
  business: 'AI Skills, Websites and Video for Small Business',
  memberships: 'Value to Victory Memberships',
};

function App({ page }: { page: PageKey }) {
  const Sections = PAGE_SECTIONS[page];
  return (
    <>
      <SiteLayout page={page}>
        {PAGE_H1[page] && <h1 className="sr-only">{PAGE_H1[page]}</h1>}
        <Sections />
      </SiteLayout>
      {page === 'home' && <WelcomePopup />}
    </>
  );
}

export default App;

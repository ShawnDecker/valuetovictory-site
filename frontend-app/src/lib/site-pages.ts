// valuetovictory.com is split into a short home page plus one page per topic (Shawn 2026-12-19).
// Every section id lives on exactly one page; links to a section go to page#id, and a link to a
// section on the page you are already on just scrolls.

export const PAGES = {
  home: '/',
  books: '/books',
  coaching: '/coaching',
  business: '/business',
  memberships: '/memberships',
} as const;

export type PageKey = keyof typeof PAGES;

const SECTION_PAGE: Record<string, string> = {
  hero: PAGES.home,
  start: PAGES.home,
  doorways: PAGES.home,
  about: PAGES.home,
  transformation: PAGES.home,
  book: PAGES.books,
  loav: PAGES.books,
  services: PAGES.coaching,
  'coaching-prices': PAGES.coaching,
  'ai-skills': PAGES.business,
  'website-design': PAGES.business,
  'video-design': PAGES.business,
  'design-samples': PAGES.business, // inside #video-design since 12-19
  products: PAGES.memberships,
  resources: PAGES.memberships,
  subscriptions: PAGES.memberships,
};

// The link target for a section: "/memberships#subscriptions".
export const sectionHref = (id: string): string => `${SECTION_PAGE[id] ?? PAGES.home}#${id}`;

// Scroll to the section if it is on this page, otherwise open its page.
export const goToSection = (id: string, e?: { preventDefault: () => void }) => {
  const el = document.getElementById(id);
  if (el) {
    e?.preventDefault();
    el.scrollIntoView({ behavior: 'smooth' });
    history.replaceState(null, '', `#${id}`);
    return;
  }
  if (!e) window.location.href = sectionHref(id);
  // with an event, let the <a href={sectionHref(id)}> navigate normally
};

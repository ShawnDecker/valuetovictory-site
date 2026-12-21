import type { ReactNode } from 'react';
import Navigation from '@/sections/Navigation';
import Footer from '@/sections/Footer';
import { StartBanners } from '@/sections/StartBlock';
import CartSheet from '@/components/cart/CartSheet';
import type { PageKey } from '@/lib/site-pages';

// Shared shell for every page: skip link, menu, the thin "start here" strips (Newsletter,
// then assessment) at the top of every page but home, the page's sections, then the footer.
const SiteLayout = ({ page, children }: { page: PageKey; children: ReactNode }) => (
  <div className="min-h-screen bg-white">
    <a
      href="#main"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-[10000] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-black focus:text-white focus:outline focus:outline-2 focus:outline-[var(--gold)]"
    >
      Skip to main content
    </a>
    <Navigation current={page} />
    <main id="main" tabIndex={-1} className={`focus:outline-none ${page === 'home' ? '' : 'pt-28 lg:pt-32'}`}>
      {page !== 'home' && <StartBanners page={page} />}
      {children}
    </main>
    <Footer />
    {/* The cart's checkout sheet, opened by the header cart icon and every Add to cart button. */}
    <CartSheet />
  </div>
);

export default SiteLayout;

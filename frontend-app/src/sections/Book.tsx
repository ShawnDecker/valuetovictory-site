import { useEffect, useRef, useState } from 'react';
import { BookOpen, Headphones, ExternalLink } from 'lucide-react';
import { VTV, go } from '@/lib/vtv-links';
import AddToCartButton from '@/components/cart/AddToCartButton';

// Running From Miracles — where to get it.
// Store links verified live 2026-11-17; Amazon Kindle (ASIN B0HCX8KMK1, live on KDP) added 2026-12-11.
// Amazon stays PAID; the free ebook is only on this site. Not listed: Barnes & Noble (no listing found).
const STORES = [
  { name: 'Amazon Kindle', href: 'https://www.amazon.com/dp/B0HCX8KMK1' },
  { name: 'Apple Books', href: 'https://books.apple.com/us/book/running-from-miracles/id1447698134' },
  { name: 'Kobo', href: 'https://www.kobo.com/us/en/ebook/running-from-miracles' },
  { name: 'Everand', href: 'https://www.everand.com/book/396163823/Running-from-Miracles' },
];

// The Lost Art of Value: ebook sold on /loav (Stripe); Amazon editions verified live 2026-12-18
// (memory reference_book_prices_links.md). Prices live here only.
const LOAV = {
  page: '/loav/',
  ebookPrice: '$17.77',
  stores: [
    { name: 'Kindle $17.77', href: 'https://www.amazon.com/dp/B0HTS3PTB2' },
    { name: 'Paperback $27.77', href: 'https://www.amazon.com/dp/B0HTKV43XC' },
    { name: 'Hardcover $34.77', href: 'https://www.amazon.com/dp/B0HTKGNLMH' },
  ],
};

const Book = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const fade = (delay: number) => ({
    className: `transition-all duration-700 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`,
    style: { transitionDelay: `${delay}ms` },
  });

  return (
    <section ref={sectionRef} id="book" className="relative w-full py-20 lg:py-32 bg-white">
      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16 items-center">
          <div {...fade(0)}>
            <img
              src="/rfm-cover.jpg"
              alt="Running From Miracles by Shawn E. Decker — book cover"
              width={794}
              height={1200}
              loading="lazy"
              className="w-full max-w-sm mx-auto rounded-lg shadow-2xl"
            />
          </div>

          <div>
            <div {...fade(100)}>
              <div className="inline-flex items-center gap-2 mb-6">
                <div className="w-8 h-[2px] bg-[var(--gold)]" />
                <span className="text-sm font-semibold uppercase tracking-wider text-[var(--gold-text)]">Books</span>
              </div>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-3">Running From Miracles</h2>
              <p className="text-lg font-semibold text-[var(--text-body)] mb-6">It&rsquo;s Time to Come Home &middot; Shawn E. Decker</p>
            </div>

            <div {...fade(200)}>
              <p className="text-lg text-[var(--text-body)] mb-4">
                A story of hope. Through the eyes of Shawn, his parents and others, you will see that even when a person
                doesn&rsquo;t see God in his or her life, He is there &mdash; even when Shawn was doing his best to run from Him.
              </p>
              <p className="text-lg text-[var(--text-body)] mb-8">
                Each chapter closes with reflections and prayers so you can apply the lessons to your own life.
              </p>
            </div>

            <div {...fade(300)}>
              <div className="grid sm:grid-cols-2 gap-3 mb-6">
                <button
                  onClick={() => go(VTV.freeBook)}
                  className="btn-primary flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-semibold"
                >
                  <BookOpen className="w-5 h-5" /> Free ebook &mdash; only here
                </button>
                <AddToCartButton
                  slug="rfm-audiobook"
                  className="px-6 py-4 rounded-lg font-semibold border-2 border-black text-black hover:bg-black hover:text-white transition-colors"
                >
                  Audiobook &mdash; $9.97
                </AddToCartButton>
              </div>
              <p className="text-sm text-[var(--text-body)] -mt-3 mb-6">
                <button onClick={() => go(VTV.audiobook)} className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-[var(--gold-text)]">
                  <Headphones className="w-4 h-4" /> More about the audiobook
                </button>
              </p>

              <p className="text-sm font-semibold uppercase tracking-wider text-[var(--text-body)] mb-3">Or read it on</p>
              <div className="flex flex-wrap gap-3">
                {STORES.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 text-black hover:border-[var(--gold)] hover:text-[var(--gold-text)] transition-colors"
                  >
                    {s.name} <ExternalLink className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Book two: The Lost Art of Value */}
        <div id="loav" className="grid lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 lg:gap-16 items-center mt-20 lg:mt-28 pt-20 lg:pt-28 border-t border-[var(--border-light)] scroll-mt-28">
          <div className="lg:order-2"><div {...fade(0)}>
            <a href={LOAV.page}>
              <img
                src="/loav/cover.jpg"
                alt="The Lost Art of Value: Time for P.I.N.K. by Shawn E. Decker — book cover"
                width={1200}
                height={1473}
                loading="lazy"
                className="w-full max-w-sm mx-auto rounded-lg shadow-2xl"
              />
            </a>
          </div></div>

          <div className="lg:order-1">
            <div {...fade(100)}>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-3">The Lost Art of Value</h2>
              <p className="text-lg font-semibold text-[var(--text-body)] mb-6">Time for P.I.N.K. &middot; Shawn E. Decker</p>
            </div>
            <div {...fade(200)}>
              <p className="text-lg text-[var(--text-body)] mb-8">
                The book behind the P.I.N.K. framework: the four things every valuation actually runs on, and how to
                measure what truly matters so you can build a life that reflects it.
              </p>
            </div>
            <div {...fade(300)}>
              <div className="grid sm:grid-cols-2 gap-3 mb-6">
                <AddToCartButton slug="loav-presale" className="btn-primary px-6 py-4 rounded-lg font-semibold">
                  eBook &mdash; {LOAV.ebookPrice}
                </AddToCartButton>
                <a
                  href={LOAV.page}
                  className="flex items-center justify-center gap-2 px-6 py-4 rounded-lg font-semibold border-2 border-black text-black hover:bg-black hover:text-white transition-colors"
                >
                  Read more about the book
                </a>
              </div>
              <p className="text-sm font-semibold uppercase tracking-wider text-[var(--text-body)] mb-3">Or order it on Amazon</p>
              <div className="flex flex-wrap gap-3">
                {LOAV.stores.map((s) => (
                  <a
                    key={s.name}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 text-black hover:border-[var(--gold)] hover:text-[var(--gold-text)] transition-colors"
                  >
                    {s.name} <ExternalLink className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Book;

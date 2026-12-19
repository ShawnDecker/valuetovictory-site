import { ArrowRight } from 'lucide-react';
import { PAGES } from '@/lib/site-pages';

// Small books strip between the free-start cards and The Story on the home page.
// Shawn 2026-12-19: "Put a small bar between the 2 with the books".
const BooksBar = () => (
  <section aria-label="Shawn's books" className="w-full bg-[var(--bg-light)] pb-2">
    <div className="section-container">
      <a
        href={`${PAGES.books}/`}
        className="group max-w-5xl mx-auto flex flex-col sm:flex-row items-center gap-5 sm:gap-7 rounded-2xl bg-[#14213d] border-l-4 border-[var(--gold)] px-6 py-5 shadow-lg hover:shadow-xl transition-shadow"
      >
        <div className="flex items-end -space-x-3 shrink-0">
          <img src="/rfm-cover.jpg" alt="Running From Miracles cover" width={794} height={1200} loading="lazy" className="w-14 sm:w-16 aspect-[2/3] object-cover rounded-sm shadow-xl -rotate-6 ring-1 ring-white/20" />
          <img src="/loav/cover.jpg" alt="The Lost Art of Value cover" width={1200} height={1473} loading="lazy" className="w-16 sm:w-[72px] aspect-[2/3] object-cover rounded-sm shadow-xl rotate-3 ring-1 ring-white/20" />
        </div>
        <div className="flex-1 text-center sm:text-left">
          <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e7c27a] mb-1">Two books by Shawn</div>
          <div className="text-white font-semibold text-lg leading-snug">
            <em className="not-italic font-bold">Running From Miracles</em>
            <span className="text-white/50 mx-2">·</span>
            <em className="not-italic font-bold">The Lost Art of Value</em>
          </div>
          <div className="text-white/70 text-sm mt-0.5">One free. One new.</div>
        </div>
        <span className="inline-flex items-center gap-2 rounded-lg bg-[var(--gold)] text-black font-semibold px-5 py-2.5 text-sm group-hover:brightness-105 shrink-0">
          See the books <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
        </span>
      </a>
    </div>
  </section>
);

export default BooksBar;

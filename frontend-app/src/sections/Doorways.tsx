import { ArrowRight } from 'lucide-react';
import { PAGES } from '@/lib/site-pages';

// Home page: one card per page, so the home page stays short and every topic has its own page.
const DOORS = [
  {
    href: PAGES.coaching,
    img: '/brand/door-coaching.jpg', alt: 'Coaching with Shawn Decker', pos: 'object-[50%_30%]', tag: 'One on one with Shawn',
    kicker: 'Coaching',
    title: 'Six Paths to Transformation',
    text: 'Life coaching and real estate consulting with Shawn. See the rates and book a free call.',
  },
  {
    href: PAGES.memberships,
    img: '/brand/door-membership.jpg', alt: 'Value to Victory memberships', pos: 'object-[50%_30%]', tag: 'VictoryPath · Value Builder · VIP',
    kicker: 'Membership',
    title: 'Join the Value Revolution',
    text: 'VictoryPath, Value Builder and Victory VIP side by side, plus the member workbooks and free tools.',
  },
  {
    href: PAGES.business,
    img: '/brand/door-business.jpg', alt: 'Websites, AI and design services', pos: 'object-[50%_30%]', tag: 'Websites · AI · Video & Design',
    kicker: 'For Your Business',
    title: 'Websites, AI skills, video and social posts',
    text: 'Website design, practical AI for small business owners, video design help, and ready-made social posts.',
  },
  {
    href: PAGES.books,
    img: '/brand/door-books.jpg', alt: 'Books by Shawn Decker', pos: 'object-center', tag: 'One free. One new.',
    kicker: 'Books',
    title: 'Running From Miracles and The Lost Art of Value',
    text: "Shawn's two books: the free e-book, the audiobook, and the P.I.N.K. framework in full.",
  },
];

const Doorways = () => (
  <section id="doorways" aria-labelledby="doorways-title" className="relative w-full py-16 lg:py-24 bg-white">
    <div className="section-container">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-8 h-[2px] bg-[var(--gold)]" />
          <span className="text-sm font-semibold uppercase tracking-wider text-[var(--gold-text)]">Explore</span>
          <div className="w-8 h-[2px] bg-[var(--gold)]" />
        </div>
        <h2 id="doorways-title" className="text-3xl sm:text-4xl lg:text-5xl font-bold text-black">
          Where would you like to <span className="text-gradient">go next?</span>
        </h2>
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
        {DOORS.map((d) => (
          <a
            key={d.href}
            href={d.href}
            className="group flex flex-col bg-white border border-[var(--border-light)] rounded-2xl overflow-hidden hover:shadow-[0_18px_40px_-24px_rgba(20,22,26,.35)] hover:-translate-y-1 transition-all duration-300"
          >
            {/* Photo thumbnail in the Newsletter card style: navy wash, gold frame line, label (Shawn 12-19). */}
            <div className="relative aspect-[16/10] overflow-hidden bg-[#0b1220]">
              <img src={d.img} alt={d.alt} aria-hidden="true" loading="lazy" className={`absolute inset-0 w-full h-full object-cover ${d.pos} transition-transform duration-700 group-hover:scale-105`} />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0b1220] via-[#0b1220]/40 to-transparent" />
              <div className="absolute inset-2 border border-[#c9952e]/50 pointer-events-none" />
              <div className="absolute left-4 right-4 bottom-3">
                <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#e2b65c]">{d.kicker}</div>
                <div className="font-serif text-white text-base leading-tight">{d.tag}</div>
              </div>
            </div>
            <div className="flex flex-col flex-1 p-6 border-t-[3px] border-t-[var(--burgundy)]">
                        <h3 className="text-xl font-bold text-black leading-snug mb-2 group-hover:text-[var(--burgundy)] transition-colors">{d.title}</h3>
            <p className="text-sm text-[var(--text-body)] mb-5">{d.text}</p>
            <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-black group-hover:text-[var(--gold-text)]">
              Open {d.kicker.toLowerCase()} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
            </div>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default Doorways;

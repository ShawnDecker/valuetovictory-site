import { ArrowRight, BookOpen, Briefcase, Crown, HeartHandshake, User } from 'lucide-react';
import { PAGES } from '@/lib/site-pages';

// Home page: one card per page, so the home page stays short and every topic has its own page.
const DOORS = [
  {
    href: PAGES.coaching,
    icon: <HeartHandshake className="w-6 h-6" />,
    kicker: 'Coaching',
    title: 'Six Paths to Transformation',
    text: 'Life coaching and real estate consulting with Shawn. See the rates and book a free call.',
  },
  {
    href: PAGES.memberships,
    icon: <Crown className="w-6 h-6" />,
    kicker: 'Membership',
    title: 'Join the Value Revolution',
    text: 'VictoryPath, Value Builder and Victory VIP side by side, plus the member workbooks and free tools.',
  },
  {
    href: PAGES.business,
    icon: <Briefcase className="w-6 h-6" />,
    kicker: 'For Your Business',
    title: 'AI skills, video and social posts',
    text: 'Practical AI for small business owners, video design help, and ready-made social posts.',
  },
  {
    href: PAGES.books,
    icon: <BookOpen className="w-6 h-6" />,
    kicker: 'Books',
    title: 'Running From Miracles and The Lost Art of Value',
    text: "Shawn's two books: the free e-book, the audiobook, and the P.I.N.K. framework in full.",
  },
  {
    href: PAGES.about,
    icon: <User className="w-6 h-6" />,
    kicker: 'About',
    title: 'Value is the currency of life',
    text: 'Who Shawn is, the 24 years of valuing behind the P.I.N.K. framework, and why it works.',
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

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {DOORS.map((d) => (
          <a
            key={d.href}
            href={d.href}
            className="group flex flex-col bg-white border border-[var(--border-light)] border-t-[3px] border-t-[var(--burgundy)] rounded-2xl p-7 hover:shadow-[0_18px_40px_-24px_rgba(20,22,26,.35)] hover:-translate-y-1 transition-all duration-300"
          >
            <div className="w-12 h-12 rounded-xl bg-[#14161a] text-[var(--gold-text)] flex items-center justify-center mb-5">
              {d.icon}
            </div>
            <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[var(--burgundy)] mb-2">{d.kicker}</span>
            <h3 className="text-xl font-bold text-black leading-snug mb-2 group-hover:text-[var(--burgundy)] transition-colors">{d.title}</h3>
            <p className="text-sm text-[var(--text-body)] mb-5">{d.text}</p>
            <span className="mt-auto inline-flex items-center gap-2 text-sm font-semibold text-black group-hover:text-[var(--gold-text)]">
              Open {d.kicker.toLowerCase()} <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default Doorways;

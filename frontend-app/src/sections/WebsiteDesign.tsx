import { ArrowRight, ExternalLink, Gauge, MousePointerClick, Search, Smartphone } from 'lucide-react';

const CONSULT = 'https://assessment.valuetovictory.com/consult';

// Real sites we designed and built (screenshots taken live 2026-12-19, public/samples/web-*.jpg).
const SITES = [
  { name: 'shawnedecker.com', what: 'Author and speaker site', href: 'https://shawnedecker.com/', img: '/samples/web-shawnedecker.jpg' },
  { name: 'The Value Engine', what: 'Free assessment, membership and checkout', href: 'https://assessment.valuetovictory.com/', img: '/samples/web-value-engine.jpg' },
  { name: 'Value to Victory · Roanoke', what: 'Local services page', href: '/roanoke/', img: '/samples/web-roanoke.jpg' },
  { name: 'D & D Appraisal Services', what: 'Local business site with request form', href: '/appraisal/', img: '/samples/web-appraisal.jpg' },
];

const POINTS = [
  { icon: <Smartphone className="w-5 h-5" />, title: 'Built for phones first', text: 'Most visitors arrive on a phone, so every page is designed there first.' },
  { icon: <MousePointerClick className="w-5 h-5" />, title: 'A clear next step', text: 'Booking, sign-up and request forms that send the lead straight to you.' },
  { icon: <Search className="w-5 h-5" />, title: 'Found on Google and AI', text: 'Search basics, share previews and AI-readable pages set up from day one.' },
  { icon: <Gauge className="w-5 h-5" />, title: 'Fast and easy to update', text: 'Quick to load, simple to change, and hosted without a monthly site builder.' },
];

const WebsiteDesign = () => (
  <section id="website-design" aria-labelledby="website-design-title" className="relative w-full py-20 lg:py-28 bg-[var(--bg-light)]">
    <div className="section-container">
      <div className="text-center max-w-3xl mx-auto mb-12">
        <div className="inline-flex items-center gap-2 mb-6">
          <div className="w-8 h-[2px] bg-[var(--gold)]" />
          <span className="text-sm font-semibold uppercase tracking-wider text-[var(--burgundy)]">Website Design</span>
          <div className="w-8 h-[2px] bg-[var(--gold)]" />
        </div>
        <h2 id="website-design-title" className="text-3xl sm:text-4xl lg:text-5xl text-black mb-6">
          Websites that <span className="text-gradient">bring you work</span>
        </h2>
        <p className="text-lg text-[var(--text-body)]">
          We design and build websites for small businesses, authors and local services: a site that looks the part,
          explains what you do, and turns visitors into calls, bookings and sign-ups.
        </p>
      </div>

      <div className="grid sm:grid-cols-2 gap-6 max-w-6xl mx-auto mb-12">
        {SITES.map((s) => (
          <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="group bg-white rounded-2xl overflow-hidden border border-[var(--border-light)] hover:shadow-[0_18px_40px_-24px_rgba(20,22,26,.45)] hover:-translate-y-1 transition-all duration-300">
            <div className="bg-[#e9e9ec] px-3 py-2 flex items-center gap-1.5 border-b border-[var(--border-light)]" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" /><span className="w-2.5 h-2.5 rounded-full bg-[#febc2e]" /><span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-3 text-[11px] text-black/50 truncate">{s.href.startsWith('/') ? `valuetovictory.com${s.href}` : s.href.replace(/^https:\/\//, '')}</span>
            </div>
            <img src={s.img} alt={`${s.name} website`} width={1280} height={800} loading="lazy" className="w-full aspect-[16/10] object-cover object-top" />
            <div className="p-5 flex items-center justify-between gap-3">
              <div>
                <h3 className="text-lg text-black group-hover:text-[var(--burgundy)] transition-colors">{s.name}</h3>
                <p className="text-sm text-[var(--text-body)]">{s.what}</p>
              </div>
              <ExternalLink className="w-5 h-5 text-[var(--gold-text)] flex-shrink-0" />
            </div>
          </a>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 max-w-6xl mx-auto">
        {POINTS.map((p) => (
          <div key={p.title} className="bg-white rounded-xl p-5 border-t-[3px] border-t-[var(--burgundy)] shadow-sm">
            <div className="w-10 h-10 rounded-sm bg-[#14161a] text-[var(--gold-text)] flex items-center justify-center mb-3">{p.icon}</div>
            <h3 className="text-base font-bold text-black mb-1">{p.title}</h3>
            <p className="text-sm text-[var(--text-body)]">{p.text}</p>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <a href={CONSULT} className="btn-primary flex items-center justify-center gap-2">
          Talk about your website: free 30-minute call <ArrowRight className="w-5 h-5" />
        </a>
      </div>
    </div>
  </section>
);

export default WebsiteDesign;

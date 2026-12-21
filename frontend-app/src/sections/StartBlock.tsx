import { useState } from 'react';
import { ArrowRight, Check, Phone } from 'lucide-react';
import { VTV, go } from '@/lib/vtv-links';

// The two first steps, side by side: the free assessment and the free Newsletter.
// Shown near the top of the home page and as the closing block on every other page.
// The Newsletter form signs people up in place (same endpoint as /daily) and the
// welcome email goes out from the assessment app.

const SIGNUP_URL = 'https://assessment.valuetovictory.com/api/giveaway-signup';

type Status = 'idle' | 'sending' | 'done' | 'error';

interface StartBlockProps {
  variant?: 'top' | 'closing';
  page?: string; // which page it sits on, for utm_content
}

// Card thumbnails: the assessment's copper gauge mark over a P.I.N.K. pillar chart, and the
// Newsletter's gold envelope over a small inbox preview. Same marks the assessment app uses.
// Order T, P, I, N, K (Shawn 12-19): Time first, the container for the other four.
// Mini version of the assessment site's hero (Shawn 12-19: "the one like the other"):
// cream panel with the headline, navy panel with the gauge mark and the five pillars in T P I N K order.
const PILLAR_ROWS = [['T', 'Time', 36], ['P', 'People', 72], ['I', 'Influence', 48], ['N', 'Numbers', 84], ['K', 'Knowledge', 60]] as const;

const AssessmentThumb = () => (
  <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-[var(--gold)]/40 grid grid-cols-[1.45fr_1fr]" aria-hidden="true">
    <div className="bg-[#faf7f1] flex flex-col justify-center px-4 sm:px-5">
      <div className="text-[8px] sm:text-[9px] font-semibold tracking-[0.18em] uppercase text-[#9a6b1f] mb-1.5">Free 5-minute assessment</div>
      <div className="text-[#14213d] font-extrabold leading-[1.05] text-lg sm:text-2xl">
        What&rsquo;s your <span className="block font-serif italic font-normal text-[#a07a2c]">Master Value</span>Score?
      </div>
      <span className="mt-2.5 self-start rounded-md bg-[#c9952e] text-[#14161a] text-[9px] sm:text-[10px] font-semibold px-2.5 py-1">Take the Free Assessment</span>
    </div>
    {/* Gauge moved up, T P I N K as score bars (Shawn 12-19). */}
    <div className="bg-[radial-gradient(ellipse_at_50%_20%,#1d2b4a,#0b1220_80%)] flex flex-col items-center justify-start pt-2.5 sm:pt-3 pb-2.5 gap-1.5 sm:gap-2 border-l-2 border-[#c9952e]">
      <img src="/brand/assessment-gauge.svg" alt="Value Engine assessment gauge" width={64} height={64} className="w-9 h-9 sm:w-12 sm:h-12 drop-shadow-xl" />
      {/* Score rows like the earlier card (Shawn 12-19: "like you had earlier"). */}
      <div className="flex-1 w-full flex flex-col justify-center gap-1 px-2 sm:px-3">
        {PILLAR_ROWS.map(([l, name, v], k) => (
          <div key={l} className={`rounded-md px-1.5 sm:px-2 py-[3px] sm:py-1 flex items-center gap-1.5 ${k === 0 ? 'bg-white' : 'bg-white/10'}`}>
            <span className={`text-[8px] sm:text-[10px] font-bold w-2 sm:w-2.5 ${k === 0 ? 'text-[var(--burgundy)]' : 'text-[#e7c27a]'}`}>{l}</span>
            <span className={`text-[7px] sm:text-[9px] w-11 sm:w-12 truncate ${k === 0 ? 'text-black' : 'text-white/80'}`}>{name}</span>
            <span className={`flex-1 h-1 sm:h-1.5 rounded-full ${k === 0 ? 'bg-black/10' : 'bg-white/10'}`}>
              <span className="block h-full rounded-full bg-gradient-to-r from-[#8b5a2b] to-[#e7c27a]" style={{ width: `${v}%` }} />
            </span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

const NewsletterThumb = () => (
  // Mini version of the /daily header (Shawn 12-19: "make this section more like the newsletter").
  <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[radial-gradient(ellipse_at_50%_0%,#1d2b4a,#0b1220_75%)] border border-[var(--gold)]/40 flex flex-col items-center justify-center text-center px-4" aria-hidden="true">
    <img src="/brand/vtv-crest-gold.png" alt="Value to Victory crest" width={64} height={64} className="w-11 h-11 sm:w-14 sm:h-14 object-contain drop-shadow-xl mb-1.5" />
    <div className="text-[9px] sm:text-[10px] font-semibold tracking-[0.3em] text-[#d9a640]">VALUE TO VICTORY</div>
    <div className="font-serif text-2xl sm:text-3xl text-white leading-tight mt-0.5">The Newsletter</div>
    <div className="flex items-center gap-2 my-1.5 w-2/3">
      <span className="flex-1 h-px bg-gradient-to-r from-transparent to-[#d9a640]" /><span className="text-[#d9a640] text-[10px]">✦</span><span className="flex-1 h-px bg-gradient-to-l from-transparent to-[#d9a640]" />
    </div>
    <div className="font-serif italic text-sm sm:text-base text-[#f1dfb6]">Master Your Value</div>
    {/* Phones: its own line under the tagline (in the corner it ran into "Master Your Value"). */}
    <div className="mt-1 sm:mt-0 sm:absolute sm:left-4 sm:bottom-3 text-[9px] sm:text-[10px] uppercase tracking-[0.16em] text-[var(--gold)] font-semibold">Free · every day</div>
  </div>
);

// Shared Newsletter sign-up state and submit, used by the cards and the thin top banners.
const useNewsletterSignup = (page: string, variant: string) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setMessage('');
    let ad: Record<string, string> = {};
    try { ad = JSON.parse(localStorage.getItem('vtv_attribution') || '{}') || {}; } catch { /* no saved ad tags */ }
    try {
      const r = await fetch(SIGNUP_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          source: 'newsletter',
          _honey: honey,
          utm_source: ad.utm_source || 'valuetovictory',
          utm_medium: ad.utm_medium || 'web',
          utm_campaign: ad.utm_campaign || 'site-start-block',
          utm_content: ad.utm_content || `${page}_${variant}`,
        }),
      });
      const data = await r.json().catch(() => ({}));
      if (r.ok && data.ok) {
        setStatus('done');
        setMessage(`You're in${name.trim() ? `, ${name.trim().split(/\s+/)[0]}` : ''}. Check your inbox for the welcome email.`);
      } else {
        setStatus('error');
        setMessage(data.error || 'Something went wrong. Please try again.');
      }
    } catch {
      setStatus('error');
      setMessage('Could not reach the sign-up. Please try again in a moment.');
    }
  };

  return { name, setName, email, setEmail, honey, setHoney, status, message, submit };
};

const StartBlock = ({ variant = 'closing', page = 'home' }: StartBlockProps) => {
  const { name, setName, email, setEmail, honey, setHoney, status, message, submit } = useNewsletterSignup(page, variant);
  const dark = variant === 'closing';

  const field = dark
    ? 'w-full min-w-0 px-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]'
    : 'w-full min-w-0 px-4 py-3.5 bg-white border border-[var(--border-light)] rounded-xl text-black placeholder:text-black/40 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]';

  return (
    <section
      id="start"
      aria-labelledby={`start-title-${variant}`}
      className={`relative w-full overflow-hidden ${dark ? 'bg-black py-20 lg:py-28' : 'bg-[var(--bg-light)] pt-6 lg:pt-8 pb-10 lg:pb-12'}`}
    >
      {dark && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -left-32 top-1/2 -translate-y-1/2 w-64 h-64 bg-[var(--gold)] rounded-full opacity-10 blur-3xl" />
          <div className="absolute -right-32 top-1/2 -translate-y-1/2 w-64 h-64 bg-[var(--gold)] rounded-full opacity-10 blur-3xl" />
        </div>
      )}
      <div className="section-container relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 mb-4">
            <div className="w-8 h-[2px] bg-[var(--gold)]" />
            <span className={`text-sm font-semibold uppercase tracking-wider ${dark ? 'text-[var(--gold)]' : 'text-[var(--gold-text)]'}`}>Start Here, Free</span>
            <div className="w-8 h-[2px] bg-[var(--gold)]" />
          </div>
          <h2 id={`start-title-${variant}`} className={`text-3xl sm:text-4xl lg:text-5xl font-bold ${dark ? 'text-white' : 'text-black'}`}>
            {dark ? <>Ready to transform <span className="text-[var(--gold-text)]">your life?</span></> : <>Two free ways to <span className="text-gradient">start today</span></>}
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Free assessment */}
          <div className={`rounded-3xl p-5 lg:p-7 flex flex-col ${dark ? 'bg-white/5 border border-white/15' : 'bg-white shadow-lg'}`}>
            <div className="mb-6"><AssessmentThumb /></div>
            <h3 className={`text-2xl font-bold mb-3 ${dark ? 'text-white' : 'text-black'}`}>Take the free assessment</h3>
            <p className={`mb-5 ${dark ? 'text-white/75' : 'text-[var(--text-body)]'}`}>
              25 questions, about 5 minutes. See your P.I.N.K. score across People, Influence, Numbers, Knowledge and Time, and where your value is leaking.
            </p>
            <ul className={`space-y-2 mb-7 text-sm ${dark ? 'text-white/70' : 'text-[var(--text-body)]'}`}>
              {['No credit card', 'Free score and report', 'A personal action plan'].map((t) => (
                <li key={t} className="flex items-center gap-2"><Check className="w-4 h-4 text-[var(--gold-text)]" />{t}</li>
              ))}
            </ul>
            <button
              onClick={() => go(VTV.join)}
              className="mt-auto inline-flex items-center justify-center px-7 py-4 bg-[var(--gold)] text-black font-semibold rounded-xl hover:bg-[var(--gold-dark)] transition-colors group"
            >
              Take the Free Assessment
              <ArrowRight className="ml-2 w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* Free Newsletter */}
          <div id={variant === 'top' ? 'newsletter' : undefined} className={`rounded-3xl p-5 lg:p-7 flex flex-col ${dark ? 'bg-white/5 border border-white/15' : 'bg-white shadow-lg'}`}>
            <div className="mb-6"><NewsletterThumb /></div>
            <h3 className={`text-2xl font-bold mb-3 ${dark ? 'text-white' : 'text-black'}`}>Get the free Newsletter</h3>
            <p className={`mb-6 ${dark ? 'text-white/75' : 'text-[var(--text-body)]'}`}>
              A short daily email from Shawn: one idea about time, value and people you can use the same day.
            </p>
            {status === 'done' ? (
              <div role="status" className={`mt-auto rounded-xl p-5 flex items-start gap-3 ${dark ? 'bg-[var(--gold)]/15 text-white' : 'bg-[var(--gold)]/10 text-black'}`}>
                <Check className="w-5 h-5 text-[var(--gold-text)] flex-shrink-0 mt-0.5" />
                <span>{message}</span>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-auto space-y-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="First name"
                  aria-label="First name"
                  autoComplete="given-name"
                  required
                  className={field}
                />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  aria-label="Email address"
                  autoComplete="email"
                  required
                  className={field}
                />
                {/* hidden from people; bots fill it in */}
                <input
                  type="text"
                  value={honey}
                  onChange={(e) => setHoney(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  className="absolute -left-[9999px] w-px h-px opacity-0"
                  name="_honey"
                />
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="w-full inline-flex items-center justify-center gap-4 px-6 py-3 rounded-xl border border-[#b8862f] bg-gradient-to-b from-[#f2cf72] to-[#c9952e] text-[#14161a] shadow-[0_8px_24px_-10px_rgba(201,149,46,.8)] hover:brightness-105 transition disabled:opacity-60"
                >
                  {status === 'sending' ? (
                    <span className="font-semibold py-1.5">Signing you up…</span>
                  ) : (
                    <>
                      <img src="/brand/newsletter-letter-navy.png" alt="Newsletter envelope" width={36} height={36} className="w-9 h-9" />
                      <span className="flex flex-col items-start leading-tight">
                        <small className="text-[10px] tracking-[0.18em] uppercase opacity-80">Free</small>
                        <b className="font-serif font-normal text-lg">Get the Newsletter</b>
                      </span>
                      <span className="text-xl ml-auto sm:ml-2">→</span>
                    </>
                  )}
                </button>
                {status === 'error' && <p role="alert" className={`text-sm ${dark ? 'text-red-300' : 'text-red-700'}`}>{message}</p>}
                <p className={`text-xs ${dark ? 'text-white/50' : 'text-black/50'}`}>Free. Unsubscribe any time.</p>
              </form>
            )}
          </div>
        </div>

        {dark && (
          <p className="text-center mt-8 text-white/70">
            Rather talk?{' '}
            <a href={VTV.phoneHref} className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[var(--gold)] underline-offset-4 hover:underline">
              <Phone className="w-4 h-4" /> Call {VTV.phoneDisplay}
            </a>
          </p>
        )}
      </div>
    </section>
  );
};

// Thin horizontal sign-up strips shown at the top of every page but home (Shawn 12-21:
// "horizontal at the top, newsletter first then assessment, keep kinda thin").
export const StartBanners = ({ page = 'page' }: { page?: string }) => {
  const { name, setName, email, setEmail, honey, setHoney, status, message, submit } = useNewsletterSignup(page, 'banner');
  const field = 'min-w-0 w-full sm:w-40 lg:w-44 px-4 py-3 bg-white/10 border border-white/25 rounded-xl text-sm text-white placeholder:text-white/55 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]';
  return (
    <section aria-label="Start here, free" className="section-container pt-4 pb-4">
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Newsletter first: navy, gold crest and rule, like the /daily header (Shawn 12-21: about twice as thick, more designed). */}
        <div id="newsletter" className="relative overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_15%_0%,#22335a,#0b1220_70%)] border border-[var(--gold)]/50 shadow-[0_18px_40px_-24px_rgba(11,18,32,.9)] px-4 py-5 sm:px-6 lg:px-8 lg:py-5 flex flex-col lg:flex-row lg:items-center gap-4 lg:gap-6">
          <div className="absolute -right-16 -top-16 w-56 h-56 rounded-full bg-[var(--gold)] opacity-[0.07] blur-3xl pointer-events-none" aria-hidden="true" />
          <div className="relative flex items-center gap-4 min-w-0 lg:flex-1">
            <img src="/brand/vtv-crest-gold.png" alt="Value to Victory crest" width={64} height={64} className="w-12 h-12 sm:w-16 sm:h-16 object-contain drop-shadow-xl flex-shrink-0" />
            <div className="min-w-0">
              <div className="text-[10px] sm:text-[11px] font-semibold tracking-[0.25em] uppercase text-[#d9a640]">Free · every day</div>
              <div className="font-serif text-2xl sm:text-3xl text-white leading-tight">The Newsletter</div>
              <div className="flex items-center gap-2 my-1 max-w-[16rem]" aria-hidden="true">
                <span className="flex-1 h-px bg-gradient-to-r from-[#d9a640] to-transparent" /><span className="text-[#d9a640] text-[10px]">✦</span><span className="flex-1 h-px bg-gradient-to-l from-[#d9a640] to-transparent" />
              </div>
              <div className="hidden sm:block text-sm text-white/75 whitespace-nowrap"><span className="font-serif italic text-[#f1dfb6]">Master Your Value.</span> One idea a day you can use.</div>
            </div>
          </div>
          {status === 'done' ? (
            <div role="status" className="relative flex items-center gap-2 text-white"><Check className="w-5 h-5 text-[var(--gold)]" />{message}</div>
          ) : (
            <form onSubmit={submit} className="relative grid grid-cols-2 sm:flex sm:flex-row gap-2.5 sm:items-center">
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="First name" aria-label="First name" autoComplete="given-name" required className={field} />
              <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" aria-label="Email address" autoComplete="email" required className={field} />
              <input type="text" value={honey} onChange={(e) => setHoney(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[9999px] w-px h-px opacity-0" name="_honey" />
              <button type="submit" disabled={status === 'sending'} className="col-span-2 inline-flex items-center justify-center gap-3 px-5 py-2 rounded-xl border border-[#b8862f] bg-gradient-to-b from-[#f2cf72] to-[#c9952e] text-[#14161a] shadow-[0_8px_24px_-10px_rgba(201,149,46,.8)] whitespace-nowrap hover:brightness-105 transition disabled:opacity-60">
                {status === 'sending' ? <span className="font-semibold py-1.5">Signing you up…</span> : (
                  <>
                    <img src="/brand/newsletter-letter-navy.png" alt="Newsletter envelope" width={32} height={32} className="w-8 h-8" />
                    <span className="flex flex-col items-start leading-tight">
                      <small className="text-[9px] tracking-[0.18em] uppercase opacity-80">Free</small>
                      <b className="font-serif font-normal text-base">Get the Newsletter</b>
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
              {status === 'error' && <p role="alert" className="col-span-2 text-xs text-red-300 sm:max-w-[10rem]">{message}</p>}
            </form>
          )}
        </div>

        {/* Then the assessment: cream panel with the gauge and the T P I N K pillars, like the assessment hero. */}
        <div className="relative overflow-hidden rounded-2xl bg-[#faf7f1] border border-[var(--gold)]/50 shadow-[0_18px_40px_-28px_rgba(20,33,61,.6)] flex flex-row items-stretch">
          <div className="hidden sm:flex flex-row items-center gap-3 bg-[radial-gradient(ellipse_at_30%_20%,#1d2b4a,#0b1220_80%)] border-r-2 border-[#c9952e] px-4 py-3" aria-hidden="true">
            {/* Small copy of the assessment card's panel (Shawn 12-21): gauge plus the T P I N K score rows. */}
            <img src="/brand/assessment-gauge.svg" alt="Value Engine assessment gauge" width={44} height={44} className="w-11 h-11 drop-shadow-xl flex-shrink-0" />
            <div className="w-36 flex flex-col gap-[3px]">
              {PILLAR_ROWS.map(([l, name, v], k) => (
                <div key={l} className={`rounded px-1.5 py-[2px] flex items-center gap-1.5 ${k === 0 ? 'bg-white' : 'bg-white/10'}`}>
                  <span className={`text-[9px] font-bold w-2 ${k === 0 ? 'text-[var(--burgundy)]' : 'text-[#e7c27a]'}`}>{l}</span>
                  <span className={`text-[8px] w-11 truncate ${k === 0 ? 'text-black' : 'text-white/80'}`}>{name}</span>
                  <span className={`flex-1 h-1 rounded-full ${k === 0 ? 'bg-black/10' : 'bg-white/10'}`}>
                    <span className="block h-full rounded-full bg-gradient-to-r from-[#8b5a2b] to-[#e7c27a]" style={{ width: `${v}%` }} />
                  </span>
                </div>
              ))}
            </div>
          </div>
          <div className="flex-1 min-w-0 flex flex-row items-center gap-3 sm:gap-6 px-4 py-4 sm:px-6 lg:px-8 lg:py-5">
            <div className="min-w-0 flex-1">
              <div className="text-[10px] sm:text-[11px] font-semibold tracking-[0.22em] uppercase text-[#9a6b1f]">Free 5-minute assessment</div>
              <div className="text-[#14213d] font-extrabold text-lg sm:text-2xl leading-tight">What&rsquo;s your <span className="font-serif italic font-normal text-[#a07a2c]">Master Value</span> Score?</div>
              <div className="hidden sm:block text-sm text-black/60 mt-1">25 questions, about 5 minutes. No credit card.</div>
            </div>
            <button onClick={() => go(VTV.join)} className="flex-shrink-0 inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-xl bg-[var(--burgundy)] text-white text-sm sm:text-base font-semibold whitespace-nowrap shadow-[0_8px_24px_-12px_rgba(139,26,55,.8)] hover:opacity-90 transition group">
              <span className="sm:hidden">Start free</span><span className="hidden sm:inline">Take the Free Assessment</span>
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StartBlock;

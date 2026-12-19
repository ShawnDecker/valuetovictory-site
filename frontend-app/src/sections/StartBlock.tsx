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
// Same look as the Newsletter thumbnail (Shawn 12-19: "make similar to the top of the newsletter").
const PILLARS = [['T', 'Time', 36], ['P', 'People', 72], ['I', 'Influence', 48], ['N', 'Numbers', 84], ['K', 'Knowledge', 60]] as const;

const AssessmentThumb = () => (
  <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[linear-gradient(135deg,#1a1c21,#0c0d10)] border border-[var(--gold)]/40" aria-hidden="true">
    <img src="/brand/assessment-gauge.svg" alt="" width={64} height={64} className="absolute left-5 top-5 w-16 h-16 sm:w-20 sm:h-20 drop-shadow-xl" />
    <div className="absolute left-5 bottom-4 text-[11px] uppercase tracking-[0.16em] text-[var(--gold)] font-semibold">Your P.I.N.K. score</div>
    <div className="absolute right-4 top-4 bottom-4 w-[52%] flex flex-col justify-between">
      {PILLARS.map(([l, name, v], i) => (
        <div key={l} className={`rounded-lg px-3 py-1.5 flex items-center gap-2 ${i === 0 ? 'bg-white' : 'bg-white/10'}`}>
          <span className={`text-[11px] font-bold w-3 ${i === 0 ? 'text-[var(--burgundy)]' : 'text-[var(--gold)]'}`}>{l}</span>
          <span className={`text-[10px] w-14 truncate ${i === 0 ? 'text-black' : 'text-white/80'}`}>{name}</span>
          <span className={`flex-1 h-1.5 rounded-full ${i === 0 ? 'bg-black/10' : 'bg-white/10'}`}>
            <span className="block h-full rounded-full bg-gradient-to-r from-[#8b5a2b] to-[var(--gold)]" style={{ width: `${v}%` }} />
          </span>
        </div>
      ))}
    </div>
  </div>
);

const NewsletterThumb = () => (
  <div className="relative aspect-[16/9] rounded-2xl overflow-hidden bg-[linear-gradient(135deg,#1a1c21,#0c0d10)] border border-[var(--gold)]/40" aria-hidden="true">
    <img src="/brand/newsletter-letter-gold.png" alt="" width={96} height={96} className="absolute left-5 top-5 w-16 h-16 sm:w-20 sm:h-20 drop-shadow-xl" />
    <div className="absolute left-5 bottom-4 text-[11px] uppercase tracking-[0.16em] text-[var(--gold)] font-semibold">Free · every day</div>
    <div className="absolute right-4 top-5 bottom-5 w-[52%] space-y-2">
      {[['Value to Victory', 'One idea for today'], ['Value to Victory', 'What is your hour worth?'], ['Value to Victory', 'People are the first pillar']].map(([from, subj], i) => (
        <div key={i} className={`rounded-lg px-3 py-2 ${i === 0 ? 'bg-white' : 'bg-white/10'}`} style={{ opacity: 1 - i * 0.25 }}>
          <div className={`text-[10px] font-bold ${i === 0 ? 'text-[var(--burgundy)]' : 'text-[var(--gold)]'}`}>{from}</div>
          <div className={`text-[11px] truncate ${i === 0 ? 'text-black' : 'text-white/80'}`}>{subj}</div>
        </div>
      ))}
    </div>
  </div>
);

const StartBlock = ({ variant = 'closing', page = 'home' }: StartBlockProps) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [message, setMessage] = useState('');
  const dark = variant === 'closing';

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

  const field = dark
    ? 'w-full min-w-0 px-4 py-3.5 bg-white/10 border border-white/20 rounded-xl text-white placeholder:text-white/50 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]'
    : 'w-full min-w-0 px-4 py-3.5 bg-white border border-[var(--border-light)] rounded-xl text-black placeholder:text-black/40 focus:outline-none focus:ring-2 focus:ring-[var(--gold)]';

  return (
    <section
      id="start"
      aria-labelledby={`start-title-${variant}`}
      className={`relative w-full overflow-hidden ${dark ? 'bg-black py-20 lg:py-28' : 'bg-[var(--bg-light)] py-14 lg:py-20'}`}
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
                  className={`w-full inline-flex items-center justify-center px-7 py-4 font-semibold rounded-xl transition-colors disabled:opacity-60 ${dark ? 'bg-white text-black hover:bg-[var(--gold)]' : 'bg-black text-white hover:bg-[var(--gold)] hover:text-black'}`}
                >
                  {status === 'sending' ? 'Signing you up…' : 'Sign Up Free'}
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

export default StartBlock;

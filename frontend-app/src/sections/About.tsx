import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Clock, Users, TrendingUp, Brain, BookOpen } from 'lucide-react';
import { goToSection, sectionHref } from '@/lib/site-pages';

const About = () => {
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
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const pinkElements = [
    { letter: 'P', word: 'People', icon: <Users className="w-6 h-6" />, desc: 'The relationships that shape your life', pains: ['Relationships that drain you', 'Feeling unheard at home or work', 'No one in your corner'] },
    { letter: 'I', word: 'Influence', icon: <TrendingUp className="w-6 h-6" />, desc: 'Your ability to impact others', pains: ['Your ideas get passed over', 'Hard to lead or persuade', 'Stuck in the same role'] },
    { letter: 'N', word: 'Numbers', icon: <BookOpen className="w-6 h-6" />, desc: 'The unbiased language of value', pains: ['Money leaks you can’t see', 'Working hard, not getting ahead', 'Guessing instead of knowing'] },
    { letter: 'K', word: 'Knowledge', icon: <Brain className="w-6 h-6" />, desc: 'Wisdom that multiplies success', pains: ['Learning you never use', 'Too much info, no plan', 'Skills falling behind'] }
  ];

  return (
    <section 
      ref={sectionRef}
      id="about"
      className="relative w-full pt-12 lg:pt-16 pb-20 lg:pb-32 bg-[var(--bg-light)]"
    >
      {/* Decorative elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -left-20 top-1/4 w-64 h-64 bg-[var(--gold)] rounded-full opacity-10 blur-3xl" />
        <div className="absolute right-10 bottom-10 w-4 h-4 rounded-full bg-[var(--gold)] animate-float" />
      </div>

      <div className="section-container relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left content - P.I.N.K. Framework */}
          <div className="relative order-2 lg:order-1">
            <div 
              className={`relative transition-all duration-1000 ${isVisible ? 'translate-y-0 opacity-100 scale-100' : 'translate-y-12 opacity-0 scale-95'}`}
              style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
            >
              {/* Decorative blob */}
              <div 
                className={`absolute -bottom-8 -left-8 w-48 h-48 bg-[var(--gold)] rounded-full opacity-60 blur-xl transition-all duration-800 ${isVisible ? 'scale-100' : 'scale-0'}`}
                style={{ transitionDelay: '400ms', transitionTimingFunction: 'var(--ease-elastic)' }}
              />
              
              {/* P.I.N.K. Cards */}
              <div className="relative grid grid-cols-2 gap-4">
                {pinkElements.map((element, index) => (
                  <div 
                    key={index}
                    className={`bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-500 hover:-translate-y-1 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                    style={{ transitionDelay: `${200 + index * 100}ms` }}
                  >
                    {/* Letter on top, icon moved to the corner, pain points as bullets (Shawn 12-19). */}
                    <div className="flex items-start justify-between mb-1">
                      <div className="text-4xl font-bold text-[var(--gold-text)] leading-none">{element.letter}</div>
                      <div className="w-9 h-9 bg-[var(--gold)]/10 rounded-lg flex items-center justify-center text-[var(--gold-text)] [&>svg]:w-5 [&>svg]:h-5">
                        {element.icon}
                      </div>
                    </div>
                    <div className="font-bold text-black mb-1">{element.word}</div>
                    <div className="text-sm text-[var(--text-body)] mb-3">{element.desc}</div>
                    <ul className="space-y-1.5 border-t border-[var(--border-light)] pt-3">
                      {element.pains.map((pain) => (
                        <li key={pain} className="flex items-start gap-2 text-xs text-[var(--text-body)]">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--burgundy)] flex-shrink-0" />
                          {pain}
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>

              {/* Time container */}
              <div 
                className={`mt-4 bg-black rounded-2xl p-6 text-center transition-all duration-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
                style={{ transitionDelay: '600ms' }}
              >
                <div className="flex items-center justify-center gap-2 mb-2">
                  <Clock className="w-5 h-5 text-[var(--gold-text)]" />
                  <span className="text-[var(--gold)] font-semibold">All Contained Within</span>
                </div>
                <div className="text-2xl font-bold text-white">TIME</div>
                <div className="text-white/60 text-sm mt-1">86,400 seconds every day</div>
                <ul className="mt-3 flex flex-wrap justify-center gap-x-5 gap-y-1.5 text-xs text-white/75">
                  {['Busy all day, nothing done', 'No time for what matters', 'Always catching up'].map((pain) => (
                    <li key={pain} className="flex items-center gap-2"><span className="w-1.5 h-1.5 rounded-full bg-[var(--gold)]" />{pain}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right content - Text */}
          <div className="order-1 lg:order-2">
            {/* Section label */}
            <div 
              className={`inline-flex items-center gap-2 mb-6 transition-all duration-600 ${isVisible ? 'translate-x-0 opacity-100' : '-translate-x-8 opacity-0'}`}
              style={{ transitionTimingFunction: 'var(--ease-expo-out)' }}
            >
              <div className="w-8 h-[2px] bg-[var(--gold)]" />
              <span className="text-sm font-semibold uppercase tracking-wider text-[var(--gold-text)]">The Story</span>
            </div>

            {/* Heading */}
            <h2 
              className={`text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-6 transition-all duration-800 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
              style={{ transitionTimingFunction: 'var(--ease-expo-out)', transitionDelay: '100ms' }}
            >
              Value Is the{' '}
              <span className="text-gradient">Currency of Life</span>
            </h2>

            {/* Body text */}
            <div 
              className={`space-y-4 mb-8 transition-all duration-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
              style={{ transitionTimingFunction: 'var(--ease-expo-out)', transitionDelay: '200ms' }}
            >
              <p className="text-lg text-[var(--text-body)] leading-relaxed">
                For more than 20 years I've built a business on one skill: seeing what something is really worth. Across more than 12,000 clients, the same truth kept showing up, and it reaches far beyond business: <strong>value is the currency of life</strong>.
              </p>
              <p className="text-lg text-[var(--text-body)] leading-relaxed">
                Out of years of study and practice, I built the <strong>Time for P.I.N.K. Framework</strong>: a system for understanding and growing value across People, Influence, Numbers and Knowledge, all within the container of Time.
              </p>
              <p className="text-lg text-[var(--text-body)] leading-relaxed">
                Now I teach it through my books, coaching and speaking, so you can see where your time and value are leaking, and fix it.
              </p>
            </div>

            {/* Book quote */}
            <div 
              className={`bg-white rounded-2xl p-6 shadow-lg mb-8 transition-all duration-600 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
              style={{ transitionTimingFunction: 'var(--ease-expo-out)', transitionDelay: '300ms' }}
            >
              <blockquote className="text-[var(--text-body)] italic mb-4">
                "The Lost Art of Value isn't just a book — it's a roadmap for measuring what truly matters and building a life that reflects it."
              </blockquote>
              <cite className="font-semibold text-black not-italic">— Shawn Decker, Author</cite>
            </div>

            {/* CTA Link */}
            <a
              href={sectionHref('subscriptions')}
              onClick={(e) => goToSection('subscriptions', e)}
              className={`inline-flex items-center gap-2 text-black font-semibold group transition-all duration-400 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}
              style={{ transitionTimingFunction: 'var(--ease-expo-out)', transitionDelay: '400ms' }}
            >
              <span className="relative">
                Explore the Products
                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[var(--gold)] transition-all duration-300 group-hover:w-full" />
              </span>
              <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-2" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import { ARTICLES, PAGE_ARTICLES, articleLink } from '@/lib/articles';

// "From the Newsletter": three articles that match the page's topic (Shawn 12-21).
export default function RelatedArticles({ page }: { page: string }) {
  const slugs = PAGE_ARTICLES[page] || [];
  if (!slugs.length) return null;
  return (
    <section id="related-articles" aria-label="Articles from the newsletter" className="py-16 bg-black text-white border-t border-white/10">
      <div className="section-container">
        <p className="text-center text-xs tracking-[0.3em] uppercase text-[var(--gold)] font-semibold">From the Newsletter</p>
        <h2 className="text-center text-3xl md:text-4xl font-serif mt-3">Read More on This</h2>
        <div className="grid gap-5 md:grid-cols-3 mt-10">
          {slugs.map((s) => {
            const a = ARTICLES[s];
            return (
              <a key={s} href={articleLink(s, page)}
                className="group flex flex-col gap-2 rounded-xl border border-white/10 border-t-[3px] border-t-[var(--gold)] bg-white/[0.03] p-6 transition hover:-translate-y-1 hover:border-[var(--gold)]">
                <span className="text-[11px] tracking-[0.14em] uppercase text-[var(--gold)] font-bold">{a.kicker} · {a.minutes} min read</span>
                <span className="text-lg font-semibold leading-snug">{a.title}</span>
                <span className="text-sm text-white/70 leading-relaxed flex-1">{a.description}</span>
                <span className="text-sm font-semibold text-[var(--gold)]">Read the article →</span>
              </a>
            );
          })}
        </div>
        <p className="text-center mt-8">
          <a href={articleLink('', page + '_all')} className="text-[var(--gold)] font-semibold underline-offset-4 hover:underline">See all articles →</a>
        </p>
      </div>
    </section>
  );
}

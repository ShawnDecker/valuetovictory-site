import { useState } from 'react';
import { Star, BookOpen, Gift, Tv, Quote, Mail, User, Flame, AlertTriangle, Facebook, Instagram, Youtube, Linkedin, Twitter, Phone, Headphones, BookText, Newspaper, Compass } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { VTV, go } from '@/lib/vtv-links';

const IMG = '/shawnedecker';

export default function ShawnDeckerPage() {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsDialogOpen(false);
    // Hand off to the real free-book signup on the funnel app.
    go(formData.email ? `${VTV.freeBook}?email=${encodeURIComponent(formData.email)}` : VTV.freeBook);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] texture-overlay">
      {/* Hero Section */}
      <section className="gritty-bg text-gray-300 py-16 md:py-24 relative">
        <div className="container mx-auto px-4 max-w-6xl relative z-10">
          <div className="flex items-center justify-center gap-2 mb-8">
            <Flame className="w-5 h-5 rust-accent" />
            <p className="text-sm md:text-base rust-accent tracking-widest uppercase">
              Still Fighting. Still Standing. Not Done Yet.
            </p>
            <Flame className="w-5 h-5 rust-accent" />
          </div>
          <div className="text-center mb-12">
            <p className="text-lg md:text-xl text-gray-500 mb-6 italic">
              "I thought I had it all figured out. I was wrong."
            </p>
            <h1 className="text-3xl md:text-5xl lg:text-6xl stressed-heading mb-6 leading-tight text-gray-200">
              I've Built Success<br />
              <span className="rust-text">But Something's Missing</span><br />
              <span className="text-2xl md:text-4xl text-gray-500">And I'm Not Afraid To Admit It</span>
            </h1>
          </div>
          <div className="flex flex-wrap justify-center gap-6 mb-12">
            <div className="text-center px-4 py-2 border border-gray-800 bg-black/30">
              <p className="text-lg md:text-xl rust-accent font-bold">"Raw"</p>
            </div>
            <div className="text-center px-4 py-2 border border-gray-800 bg-black/30">
              <p className="text-lg md:text-xl rust-accent font-bold">"Unfiltered"</p>
            </div>
            <div className="text-center px-4 py-2 border border-gray-800 bg-black/30">
              <p className="text-lg md:text-xl rust-accent font-bold">"Real"</p>
            </div>
          </div>
          <div className="weathered-card rounded-sm p-6 md:p-8 max-w-4xl mx-auto">
            <p className="text-lg md:text-xl text-center leading-relaxed text-gray-400">
              I'm giving away 1 million copies of my book <em className="rust-accent font-bold not-italic">Running From Miracles</em> because I know what it's like to have everything and still feel empty. This isn't about selling books. This is about finding peace.
            </p>
            <div className="scratched-divider my-6"></div>
            <p className="text-center text-gray-500 text-sm">
              Featured on <em>God-Made Millionaire</em> TV with TC Bradley
            </p>
          </div>
        </div>
      </section>

      {/* Book & Author Section */}
      <section className="py-16 md:py-24 dimmed-section">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center">
              <div className="relative inline-block">
                <img
                  src={`${IMG}/rfm-cover.jpg`}
                  alt="Running From Miracles by Shawn E. Decker, book cover"
                  className="w-full max-w-sm rounded-sm shadow-2xl mx-auto"
                />
                <div className="absolute -bottom-4 -right-4 bg-[#1a1a1a] border border-gray-800 px-4 py-2">
                  <p className="text-xs rust-accent uppercase tracking-wider">Limited Giveaway</p>
                </div>
              </div>
              <div className="flex justify-center gap-1 mt-6">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 rust-accent fill-current opacity-70" />
                ))}
              </div>
            </div>
            <div className="text-center md:text-left">
              <div className="relative inline-block mb-6">
                <img
                  src={`${IMG}/shawn-author.jpg`}
                  alt="Shawn Decker"
                  className="w-48 h-48 md:w-56 md:h-56 object-cover mx-auto md:mx-0 border-2 border-gray-800 shadow-xl"
                />
                <div className="absolute -bottom-2 -left-2 w-full h-full border-2 border-[#5a4a3a] -z-10"></div>
              </div>
              <h2 className="text-3xl md:text-4xl stressed-heading text-gray-200 mb-2">Shawn Decker</h2>
              <p className="text-lg text-gray-500 mb-6 italic">"I'm still figuring it out, just like you."</p>
              <div className="space-y-4 text-gray-400">
                <p className="text-sm leading-relaxed">
                  Father. Coach. Author. Entrepreneur. Founder of <span className="rust-accent">Value to Victory</span>. Motivational speaker with <span className="rust-accent">The Power of Value</span>. I've worn all these hats. Author of <em>Running From Miracles</em> and <em>The Lost Art of Value</em>. I've built businesses. I've been on TV. From the outside, it looks like success.
                </p>
                <p className="text-sm leading-relaxed">
                  But here's what they don't tell you: <span className="rust-accent">success without purpose is just noise.</span> I spent years running from the very thing I needed most.
                </p>
                <p className="text-sm leading-relaxed">
                  This book is my confession. My struggle. My unfinished journey.
                </p>
              </div>
              <div className="mt-4 pt-4 border-t border-gray-800">
                <p className="text-xs text-gray-600">
                  Roanoke, Virginia
                </p>
              </div>
              <div className="mt-6 pt-6 border-t border-gray-800">
                <div className="flex items-center justify-center md:justify-start gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 rust-accent" />
                  <span className="text-xs rust-accent uppercase tracking-wider">Reader Warning</span>
                </div>
                <p className="text-gray-500 text-sm italic">
                  "This book doesn't give you easy answers. It gives you honest questions."
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Raw Truth Section */}
      <section className="py-16 md:py-20 gritty-bg">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="flex items-center justify-center gap-3 mb-8">
            <div className="h-px w-12 bg-gradient-to-r from-transparent to-gray-700"></div>
            <Flame className="w-6 h-6 rust-accent" />
            <div className="h-px w-12 bg-gradient-to-l from-transparent to-gray-700"></div>
          </div>
          <h2 className="text-2xl md:text-4xl stressed-heading text-gray-200 mb-8">
            The Truth Nobody Wants To Hear
          </h2>
          <div className="weathered-card p-8 md:p-12 mb-10">
            <Quote className="w-8 h-8 rust-accent mx-auto mb-6 opacity-50" />
            <p className="text-xl md:text-2xl text-gray-300 italic leading-relaxed mb-6">
              "You can have the house, the cars, the recognition, the bank account... and still wake up at 3 AM wondering if any of it matters."
            </p>
            <p className="text-gray-500">- Shawn Decker</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="border border-gray-800 p-6 bg-black/20">
              <p className="text-3xl rust-accent font-bold mb-2">1M</p>
              <p className="text-gray-500 text-sm">Books To Give Away</p>
              <p className="text-gray-600 text-xs mt-2">Because I can't keep this to myself anymore</p>
            </div>
            <div className="border border-gray-800 p-6 bg-black/20">
              <p className="text-3xl rust-accent font-bold mb-2">5</p>
              <p className="text-gray-500 text-sm">Languages</p>
              <p className="text-gray-600 text-xs mt-2">English, Spanish, French, German and Portuguese</p>
            </div>
            <div className="border border-gray-800 p-6 bg-black/20">
              <p className="text-3xl rust-accent font-bold mb-2">65</p>
              <p className="text-gray-500 text-sm">Chapters</p>
              <p className="text-gray-600 text-xs mt-2">Every one of them true. Some of them hard to write.</p>
            </div>
          </div>
          <button
            onClick={() => setIsDialogOpen(true)}
            className="worn-button text-gray-200 font-bold text-lg px-10 py-4 uppercase tracking-widest"
          >
            Get The Book — It's Free
          </button>
          <p className="text-gray-600 text-sm mt-4">Plus instant access to the Free Members Resource Area</p>
        </div>
      </section>

      {/* Media Section */}
      <section className="py-16 md:py-20 bg-[#0f0f0f]">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="text-center mb-12">
            <p className="text-xs rust-accent uppercase tracking-widest mb-4">They Let Me On TV Anyway</p>
            <h2 className="text-3xl md:text-4xl stressed-heading text-gray-300">AS FEATURED ON</h2>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 mb-12">
            <div className="border border-gray-800 px-8 py-4 bg-black/40">
              <span className="text-xl font-bold text-gray-400">God-Made Millionaire TV</span>
            </div>
            <div className="border border-gray-800 px-8 py-4 bg-black/40">
              <span className="text-xl font-bold text-gray-500">GEB Network</span>
            </div>
          </div>
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <img
                src={`${IMG}/gmm-tc-bradley-set.jpg`}
                alt="Shawn Decker with TC Bradley on the God-Made Millionaire set"
                loading="lazy"
                className="rounded-sm shadow-xl w-full border border-gray-800"
              />
            </div>
            <div>
              <p className="text-gray-400 mb-4 text-base leading-relaxed">
                On the set of <em>God-Made Millionaire</em> TV with host TC Bradley. Nationally syndicated on the GEB Network.
              </p>
              <img
                src={`${IMG}/gmm-interview.jpg`}
                alt="Shawn Decker being interviewed by TC Bradley on God-Made Millionaire"
                loading="lazy"
                className="rounded-sm shadow-xl w-full border border-gray-800"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Special Offer Section - From Email */}
      <section className="py-16 md:py-20 dimmed-section border-t border-gray-800">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <Gift className="w-5 h-5 rust-accent" />
            <span className="text-sm rust-accent uppercase tracking-widest">A Special Offer</span>
          </div>
          <h2 className="text-2xl md:text-3xl stressed-heading text-gray-200 mb-4">
            The Story That Made Me Stop Running
          </h2>
          <h3 className="text-lg md:text-xl text-gray-500 mb-8">
            Hear it on the drive home. Or hold it and mark it up.
          </h3>
          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <div className="weathered-card p-8 text-center flex flex-col">
              <img src={`${IMG}/rfm-audiobook-mini.jpg`} alt="Running From Miracles audiobook cover" loading="lazy" className="w-40 h-40 mx-auto mb-5 shadow-2xl border border-gray-700 object-cover" />
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1 border border-gray-700 bg-black/40 text-gray-400 text-[11px] uppercase tracking-wider px-2 py-1"><Headphones className="w-3 h-3" /> Audiobook</span>
                <span className="inline-flex items-center gap-1 border border-gray-700 bg-black/40 text-gray-400 text-[11px] uppercase tracking-wider px-2 py-1">6 hrs 10 min</span>
                <span className="inline-flex items-center gap-1 border border-gray-700 bg-black/40 text-gray-400 text-[11px] uppercase tracking-wider px-2 py-1">65 chapters</span>
              </div>
              <h4 className="text-xl stressed-heading text-gray-300 mb-2">PRESS PLAY. KEEP DRIVING.</h4>
              <p className="text-gray-500 text-sm mb-4">The whole story, start to finish, in your car, at the gym, or while you work. MP3 chapters plus the full M4B file.</p>
              <p className="text-3xl rust-accent font-bold mb-2 mt-auto">$9.97</p>
              <button onClick={() => go(VTV.audiobook)} className="worn-button text-gray-200 font-bold px-6 py-2 uppercase tracking-wider text-sm mt-4 self-center">
                Get Audiobook
              </button>
            </div>
            <div className="weathered-card p-8 text-center flex flex-col">
              <div className="flex justify-center items-end gap-3 mb-5 h-40">
                <img src={`${IMG}/rfm-print-mini.jpg`} alt="Running From Miracles paperback cover" loading="lazy" className="h-40 shadow-2xl border border-gray-700" />
                <img src={`${IMG}/rfm-es-mini.jpg`} alt="Huyendo de los milagros, Spanish edition cover" loading="lazy" className="h-28 shadow-xl border border-gray-700 opacity-90" />
              </div>
              <div className="flex flex-wrap justify-center gap-2 mb-4">
                <span className="inline-flex items-center gap-1 border border-gray-700 bg-black/40 text-gray-400 text-[11px] uppercase tracking-wider px-2 py-1"><BookText className="w-3 h-3" /> Paperback</span>
                <span className="inline-flex items-center gap-1 border border-gray-700 bg-black/40 text-gray-400 text-[11px] uppercase tracking-wider px-2 py-1">Hardcover</span>
                <span className="inline-flex items-center gap-1 border border-gray-700 bg-black/40 text-gray-400 text-[11px] uppercase tracking-wider px-2 py-1">Espa&ntilde;ol</span>
                <span className="inline-flex items-center gap-1 border border-gray-700 bg-black/40 text-gray-400 text-[11px] uppercase tracking-wider px-2 py-1">Ships from Amazon</span>
              </div>
              <h4 className="text-xl stressed-heading text-gray-300 mb-2">HOLD IT. MARK IT UP. PASS IT ON.</h4>
              <p className="text-gray-500 text-sm mb-4">Underline the parts that hit home, then hand it to someone who needs it. Printed and shipped by Amazon.</p>
              <p className="text-3xl rust-accent font-bold mb-2 mt-auto">$14.99</p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Paperback &middot; Hardcover $27.77</p>
              <div className="flex flex-wrap justify-center gap-3 mt-4">
                <a href="https://www.amazon.com/dp/B0HT4N49ZF" target="_blank" rel="noopener noreferrer" className="worn-button text-gray-200 font-bold px-6 py-2 uppercase tracking-wider text-sm">
                  Paperback on Amazon
                </a>
                <a href="https://www.amazon.com/dp/B0HTF1XZQ1" target="_blank" rel="noopener noreferrer" className="worn-button text-gray-200 font-bold px-6 py-2 uppercase tracking-wider text-sm">
                  Hardcover on Amazon
                </a>
              </div>
              <p className="text-gray-500 text-sm mt-4">
                En espa&ntilde;ol: <a href="https://www.amazon.com/dp/B0HT4X6SJL" target="_blank" rel="noopener noreferrer" className="rust-accent underline">Huyendo de los milagros (paperback)</a>
              </p>
            </div>
          </div>
          <p className="text-gray-600 text-sm">
            Prefer to read on a screen? The ebook is free. Scroll down and it's yours.
          </p>
        </div>
      </section>

      {/* The Next Book */}
      <section className="py-16 md:py-20 dimmed-section border-t border-gray-800">
        <div className="container mx-auto px-4 max-w-5xl">
          <div className="grid md:grid-cols-[260px_1fr] gap-10 items-center">
            <a href={VTV.loav} className="block">
              <img src="/loav/cover.jpg" alt="The Lost Art of Value: Time for P.I.N.K. by Shawn E. Decker, book cover" loading="lazy" className="w-56 md:w-full mx-auto shadow-2xl border border-gray-800 rounded-sm" />
            </a>
            <div className="text-center md:text-left">
              <p className="text-xs rust-accent uppercase tracking-widest mb-3">New &middot; The Next Book</p>
              <h2 className="text-2xl md:text-4xl stressed-heading text-gray-200 mb-3">The Lost Art of Value</h2>
              <p className="text-gray-500 italic mb-4">Time for P.I.N.K.</p>
              <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-xl">
                <em>Running From Miracles</em> is how I stopped running. This one is what I built after: a practical way to measure what your time, people, influence and money are really worth, and to stop trading the things that matter for the things that don't.
              </p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <a href={VTV.loav} className="worn-button text-gray-200 font-bold px-6 py-2 uppercase tracking-wider text-sm">Ebook $17.77</a>
                <a href="https://www.amazon.com/dp/B0HTKV43XC" target="_blank" rel="noopener noreferrer" className="worn-button text-gray-200 font-bold px-6 py-2 uppercase tracking-wider text-sm">Paperback on Amazon</a>
                <a href="https://www.amazon.com/dp/B0HTKGNLMH" target="_blank" rel="noopener noreferrer" className="worn-button text-gray-200 font-bold px-6 py-2 uppercase tracking-wider text-sm">Hardcover on Amazon</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Invitation */}
      <section className="py-16 md:py-20 bg-[#0f0f0f]">
        <div className="container mx-auto px-4 max-w-4xl text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <BookOpen className="w-5 h-5 rust-accent" />
            <span className="text-sm rust-accent uppercase tracking-widest">Free Book</span>
          </div>
          <h2 className="text-2xl md:text-3xl stressed-heading text-gray-200 mb-4">
            I'm Not Here To Sell You Anything
          </h2>
          <h3 className="text-lg md:text-xl text-gray-500 mb-8 italic">
            I'm here because I can't keep running anymore. And maybe you can't either.
          </h3>
          <div className="weathered-card p-8 md:p-12 mb-8">
            <Quote className="w-10 h-10 rust-accent mx-auto mb-6 opacity-40" />
            <p className="text-lg md:text-xl text-gray-400 italic leading-relaxed">
              "No matter how far you are from God, where you are in your life, where you grew up, or from which side of the tracks you came — God is waiting for you to come home to Him. And I'm still learning what that means."
            </p>
            <div className="scratched-divider my-6 mx-auto max-w-xs"></div>
            <p className="text-gray-500">- Shawn Decker</p>
          </div>
          <div className="bg-black/30 border border-gray-800 p-6 mb-8 max-w-2xl mx-auto">
            <p className="text-gray-400 text-sm leading-relaxed">
              This book won't fix your life. I can't promise that. But it might help you stop running from the things that matter most. It helped me start my journey back. Maybe it can help you start yours.
            </p>
          </div>
          <button
            onClick={() => setIsDialogOpen(true)}
            className="worn-button text-gray-200 font-bold text-lg px-10 py-4 uppercase tracking-widest"
          >
            Get Your Free Copy
          </button>
          <p className="text-gray-600 text-sm mt-4">Delivered to your inbox. No spam. Just the book.</p>
          <div className="mt-12 pt-8 border-t border-gray-800">
            <p className="text-gray-500 text-sm italic mb-6">
              <span className="rust-accent font-bold not-italic">P.S.</span> Want to keep going after the book? Start here.
            </p>
            <div className="grid md:grid-cols-2 gap-4 max-w-3xl mx-auto">
              <a href={VTV.newsletter} className="block border border-gray-800 bg-black/30 p-6 text-left hover:border-[#cd7f32] transition-colors">
                <Newspaper className="w-6 h-6 rust-accent mb-3" />
                <p className="text-gray-200 font-bold uppercase tracking-wider text-sm mb-2">The Free Newsletter</p>
                <p className="text-gray-500 text-sm mb-3">Sign up for the Newsletter. Get your free email.</p>
                <span className="rust-accent text-xs uppercase tracking-wider">Sign up free &rarr;</span>
              </a>
              <a href={VTV.assessment} className="block border border-gray-800 bg-black/30 p-6 text-left hover:border-[#cd7f32] transition-colors">
                <Compass className="w-6 h-6 rust-accent mb-3" />
                <p className="text-gray-200 font-bold uppercase tracking-wider text-sm mb-2">The Free Assessment</p>
                <p className="text-gray-500 text-sm mb-3">See where your time, people, influence and money stand today.</p>
                <span className="rust-accent text-xs uppercase tracking-wider">Take it free &rarr;</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0a0a0a] border-t border-gray-900 text-gray-500 py-12">
        <div className="container mx-auto px-4 max-w-6xl">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-bold text-gray-400 mb-4 flex items-center gap-2 uppercase tracking-wider">
                <Gift className="w-5 h-5 rust-accent" />
                The Giveaway
              </h3>
              <p className="text-sm text-gray-600">
                1 million copies. Not because I'm rich. Because I believe in this message more than I believe in making money from it.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-400 mb-4 flex items-center gap-2 uppercase tracking-wider">
                <BookOpen className="w-5 h-5 rust-accent" />
                The Book
              </h3>
              <p className="text-sm text-gray-600">
                Raw. Unfiltered. The story of a man who had it all and realized he had nothing. And the journey back.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-400 mb-4 flex items-center gap-2 uppercase tracking-wider">
                <Tv className="w-5 h-5 rust-accent" />
                The Platform
              </h3>
              <p className="text-sm text-gray-600">
                They put me on TV. And I'm still just a guy trying to figure it out.
              </p>
            </div>
          </div>
          <div className="scratched-divider mb-8"></div>
          <div className="flex flex-col md:flex-row justify-between items-center gap-4 flex-wrap">
            <a href={`mailto:${VTV.email}`} className="flex items-center gap-2 text-gray-600 hover:text-[#cd7f32]">
              <Mail className="w-4 h-4" />
              <span className="text-xs">{VTV.email}</span>
            </a>
            <a href={VTV.phoneHref} className="flex items-center gap-2 text-gray-600 hover:text-[#cd7f32]">
              <Phone className="w-4 h-4" />
              <span className="text-xs">{VTV.phoneDisplay}</span>
            </a>
            <p className="text-gray-700 text-xs">Shawn E. Decker &middot; &copy;{new Date().getFullYear()} All Rights Reserved</p>
          </div>
          <div className="text-center mt-8">
            <p className="text-xl rust-accent tracking-widest uppercase">Value to Victory</p>
            <p className="text-xs text-gray-700 mt-2">Still under construction. Like all of us.</p>
            <div className="flex justify-center gap-5 mt-5">
              <a href={"https://www.facebook.com/ShawnVTV"} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#cd7f32] transition-colors" aria-label="Shawn Decker on Facebook">
                <Facebook className="w-5 h-5" />
              </a>
              <a href={VTV.instagram} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#cd7f32] transition-colors" aria-label="Shawn Decker on Instagram">
                <Instagram className="w-5 h-5" />
              </a>
              <a href={VTV.youtube} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#cd7f32] transition-colors" aria-label="Shawn Decker on YouTube">
                <Youtube className="w-5 h-5" />
              </a>
              <a href={VTV.linkedin} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#cd7f32] transition-colors" aria-label="Shawn Decker on LinkedIn">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href={VTV.twitter} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-[#cd7f32] transition-colors" aria-label="Shawn Decker on X">
                <Twitter className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </footer>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="sm:max-w-md bg-[#141414] border-gray-800 text-gray-300">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-center text-gray-200 uppercase tracking-wider">
              Get The Book
            </DialogTitle>
          </DialogHeader>
          <div className="text-center mb-4">
            <p className="text-gray-500 text-sm">No sales pitch. No upsells. Just the book.</p>
            <p className="rust-accent text-xs mt-2 uppercase tracking-wider">
              + Free Members Resource Area Access
            </p>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <User className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
              <Input
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="pl-10 bg-[#0a0a0a] border-gray-800 text-gray-300 placeholder:text-gray-600"
                required
              />
            </div>
            <div className="relative">
              <Mail className="absolute left-3 top-3 w-5 h-5 text-gray-600" />
              <Input
                type="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="pl-10 bg-[#0a0a0a] border-gray-800 text-gray-300 placeholder:text-gray-600"
                required
              />
            </div>
            <Button
              type="submit"
              className="w-full worn-button text-gray-200 font-bold py-3 uppercase tracking-widest"
            >
              Send Me The Book
            </Button>
          </form>
          <p className="text-xs text-gray-600 text-center mt-4">
            Running From Miracles will be delivered to your inbox.
          </p>
        </DialogContent>
      </Dialog>
    </div>
  );
}

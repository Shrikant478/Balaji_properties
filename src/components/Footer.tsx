import { useState } from 'react';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
    setEmail('');
    setTimeout(() => setSubscribed(false), 4000);
  };

  return (
    <footer className="bg-slate-950 text-slate-400 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6">
        {/* Newsletter */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-6 bg-gradient-to-r from-slate-900 to-slate-800 border border-slate-800 rounded-3xl p-8 mb-14">
          <div>
            <h4 className="font-serif text-2xl font-bold text-white mb-1">
              Get New Property Alerts First
            </h4>
            <p className="text-sm text-slate-400">
              Subscribe to receive the latest deals in Jabalpur directly in your inbox.
            </p>
          </div>
          {subscribed ? (
            <div className="px-6 py-3 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full text-sm font-semibold flex items-center gap-2 whitespace-nowrap">
              ✓ Subscribed! Thank you.
            </div>
          ) : (
            <form onSubmit={handleSubscribe} className="flex w-full lg:w-auto gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="flex-1 lg:w-72 px-5 py-3 rounded-full bg-slate-800 border border-slate-700 text-white text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-full text-sm whitespace-nowrap transition-colors"
              >
                Subscribe
              </button>
            </form>
          )}
        </div>

        <div className="grid md:grid-cols-4 gap-10 pb-12 border-b border-slate-800">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <img src="/logo.png" alt="PD" className="h-14 w-auto" />
              <div>
                <div className="font-serif text-xl font-bold text-white leading-tight">Prasanth Dhurwey</div>
                <div className="text-[10px] text-amber-400 tracking-[0.25em] uppercase">Real Estate · Since 2010</div>
              </div>
            </div>
            <p className="text-sm leading-relaxed mb-5 max-w-md">
              Jabalpur's most trusted real estate consultant. Specialising in residential properties,
              commercial spaces, and premium plots across Madhya Pradesh.
            </p>
            <div className="flex flex-wrap items-center gap-2 text-sm">
              <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 rounded-full border border-emerald-500/20">
                ✓ RERA Registered
              </span>
              <span className="px-3 py-1 bg-amber-500/10 text-amber-400 rounded-full border border-amber-500/20">
                ⭐ 4.9/5 Rated
              </span>
            </div>
          </div>

          <div>
            <h4 className="font-serif text-white font-bold mb-5">Quick Links</h4>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Properties', href: '#properties' },
                { label: 'Gallery', href: '#gallery' },
                { label: 'EMI Calculator', href: '#emi-calculator' },
                { label: 'About', href: '#about' },
                { label: 'Reviews', href: '#reviews' },
                { label: 'FAQ', href: '#faq' },
                { label: 'Contact', href: '#contact' },
              ].map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="hover:text-amber-400 transition-colors">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-serif text-white font-bold mb-5">Areas We Serve</h4>
            <ul className="space-y-2 text-sm">
              {[
                'Vijay Nagar',
                'Napier Town',
                'Adhartal',
                'Suhagi',
                'Garha',
                'Panagar',
                'Wright Town',
                'Russel Chowk',
              ].map((a) => (
                <li key={a} className="hover:text-amber-400 transition-colors cursor-pointer">
                  {a}, Jabalpur
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8">
          <div className="text-xs">
            © 2024 <span className="text-white font-semibold">Prasanth Dhurwey</span>. All rights reserved.
          </div>
          <div className="text-xs">
            Crafted with <span className="text-amber-400">♥</span> in Jabalpur, Madhya Pradesh
          </div>
        </div>
      </div>
    </footer>
  );
}

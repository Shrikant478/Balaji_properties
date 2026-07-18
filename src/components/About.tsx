export default function About() {
  return (
    <section id="about" className="py-24 bg-slate-900 relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-amber-500 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - image / card */}
          <div className="relative">
            <div className="absolute -top-6 -left-6 w-full h-full border-2 border-amber-500 rounded-3xl"></div>
            <div className="relative bg-gradient-to-br from-slate-800 to-slate-700 rounded-3xl p-10 shadow-2xl border border-slate-700">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-3xl font-serif font-bold text-white shadow-lg">
                  PD
                </div>
                <div>
                  <div className="font-serif text-2xl font-bold text-white">Prasanth Dhurwey</div>
                  <div className="text-amber-400 text-sm tracking-widest uppercase">Founder & Principal Broker</div>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed mb-6 italic font-light">
                "Real estate is not just about selling properties — it's about building trust,
                understanding dreams, and delivering homes that last generations."
              </p>

              <div className="flex items-center gap-4 pt-6 border-t border-slate-700">
                <div className="flex -space-x-2">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-400 to-amber-600 border-2 border-slate-800"></div>
                  ))}
                </div>
                <div className="text-sm text-slate-400">
                  <span className="text-white font-bold">500+</span> families served
                </div>
              </div>

              {/* Signature */}
              <div className="mt-6 flex items-center gap-4">
                <div className="font-serif italic text-amber-400 text-3xl" style={{fontFamily: 'cursive'}}>
                  Prasanth
                </div>
                <div className="flex-1 border-t border-slate-700"></div>
                <div className="text-xs text-slate-500">Since 2010</div>
              </div>
            </div>
          </div>

          {/* Right - content */}
          <div>
            <div className="inline-block text-amber-400 text-xs font-bold tracking-[0.3em] uppercase mb-3">
              — About Prasanth Dhurwey —
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Jabalpur's Most
              <span className="block text-amber-400">Trusted Real Estate Expert</span>
            </h2>
            <p className="text-slate-300 text-lg leading-relaxed mb-6">
              With over <span className="text-white font-semibold">15 years of experience</span> in the
              Jabalpur real estate market, I've helped more than 500 families find their perfect homes,
              investment plots, and commercial spaces across Madhya Pradesh.
            </p>
            <p className="text-slate-400 leading-relaxed mb-8">
              From Napier Town to Vijay Nagar, Adhartal to Panagar — my deep local knowledge and
              strong builder network ensure you get the best deal, every single time. My mission is
              simple: deliver value, transparency, and trust.
            </p>

            <div className="grid grid-cols-2 gap-6 mb-8">
              {[
                { label: 'Properties Sold', value: '1,200+' },
                { label: 'Happy Clients', value: '500+' },
                { label: 'Years Active', value: '15+' },
                { label: 'Awards Won', value: '25+' },
              ].map((s) => (
                <div key={s.label} className="border-l-2 border-amber-500 pl-4">
                  <div className="font-serif text-3xl font-bold text-amber-400">{s.value}</div>
                  <div className="text-sm text-slate-400 mt-1">{s.label}</div>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-3">
              {['RERA Registered', 'Award Winning', '100% Transparent', 'Local Expert'].map((tag) => (
                <span
                  key={tag}
                  className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-sm text-slate-300"
                >
                  ✓ {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

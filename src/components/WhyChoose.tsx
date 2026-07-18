export default function WhyChoose() {
  const items = [
    {
      num: '01',
      title: 'Deep Local Knowledge',
      desc: 'Born and raised in Jabalpur, I know every lane, every neighborhood, every upcoming area before it trends.',
    },
    {
      num: '02',
      title: 'Unbeatable Prices',
      desc: 'Direct builder connections mean you get prices 10-20% lower than market — guaranteed.',
    },
    {
      num: '03',
      title: 'Zero Hidden Charges',
      desc: 'Complete transparency from day one. What I quote is what you pay — no surprises, ever.',
    },
    {
      num: '04',
      title: 'End-to-End Support',
      desc: 'From site visit to registration to loan assistance — I handle everything so you can relax.',
    },
    {
      num: '05',
      title: 'Legal Verification',
      desc: 'Every property undergoes a 27-point legal check. Your investment is 100% safe with me.',
    },
    {
      num: '06',
      title: 'Post-Sale Care',
      desc: 'My relationship with you doesn\'t end at the deal. Lifelong support for all your property needs.',
    },
  ];

  return (
    <section id="why" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block text-amber-600 text-xs font-bold tracking-[0.3em] uppercase mb-3">
            — Why Prasanth —
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Why 500+ Families
            <span className="block text-amber-600 italic font-light">Choose Me</span>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-lg">
            It's not just about selling properties — it's about building lifelong relationships.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {items.map((item) => (
            <div
              key={item.num}
              className="group relative p-8 rounded-3xl border border-slate-200 hover:border-amber-400 hover:shadow-2xl transition-all bg-white overflow-hidden"
            >
              <div className="absolute -top-4 -right-4 text-8xl font-serif font-bold text-slate-100 group-hover:text-amber-100 transition-colors">
                {item.num}
              </div>
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center mb-5 shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h3 className="font-serif text-xl font-bold text-slate-900 mb-3">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

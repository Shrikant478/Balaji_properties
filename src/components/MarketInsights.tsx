const articles = [
  {
    tag: 'Market Trend',
    color: 'bg-blue-500',
    title: 'Jabalpur Real Estate Sees 18% Price Growth in 2024',
    excerpt:
      'Areas like Vijay Nagar and Adhartal are witnessing unprecedented demand due to new infrastructure projects and IT park developments.',
    date: 'Mar 2024',
    readTime: '4 min read',
  },
  {
    tag: 'Investment Tip',
    color: 'bg-emerald-500',
    title: 'Top 5 Emerging Localities to Invest in Jabalpur',
    excerpt:
      'Panagar and Suhagi are becoming the next big investment hotspots with upcoming smart city initiatives and ring road connectivity.',
    date: 'Feb 2024',
    readTime: '6 min read',
  },
  {
    tag: 'Buyer Guide',
    color: 'bg-amber-500',
    title: 'Complete Home Loan Guide for First-Time Buyers',
    excerpt:
      'Everything you need to know about home loan eligibility, documentation, and getting the best interest rates in Madhya Pradesh.',
    date: 'Jan 2024',
    readTime: '8 min read',
  },
];

export default function MarketInsights() {
  return (
    <section id="insights" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-14 gap-4">
          <div>
            <div className="inline-block text-amber-600 text-xs font-bold tracking-[0.3em] uppercase mb-3">
              — Market Insights —
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900">
              Latest Jabalpur Property News
            </h2>
          </div>
          <p className="max-w-md text-slate-600">
            Stay informed with expert insights and market analysis from Prasanth Dhurwey's 15 years
            of experience.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {articles.map((a, idx) => (
            <article
              key={idx}
              className="group bg-slate-50 hover:bg-white rounded-3xl p-7 border border-slate-100 hover:border-amber-200 hover:shadow-xl transition-all cursor-pointer"
            >
              <span className={`inline-block ${a.color} text-white text-[10px] font-bold tracking-wider px-3 py-1.5 rounded-full mb-5`}>
                {a.tag.toUpperCase()}
              </span>
              <h3 className="font-serif text-xl font-bold text-slate-900 mb-3 group-hover:text-amber-600 transition-colors leading-snug">
                {a.title}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">{a.excerpt}</p>
              <div className="flex items-center justify-between text-xs text-slate-400 pt-4 border-t border-slate-200">
                <span>{a.date}</span>
                <span>{a.readTime}</span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

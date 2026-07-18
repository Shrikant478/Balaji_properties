export default function Testimonials() {
  const reviews = [
    {
      name: 'Rajesh Shrivastava',
      role: 'Businessman · Napier Town, Jabalpur',
      text: 'Prasanth ji helped me find the perfect commercial space in Russel Chowk at a price I never thought possible. His market knowledge is unmatched. Best real estate consultant in Jabalpur, hands down!',
      rating: 5,
      initials: 'RS',
      color: 'from-blue-500 to-blue-700',
    },
    {
      name: 'Priya Tiwari',
      role: 'Software Engineer · Vijay Nagar, Jabalpur',
      text: 'Bought my first 3BHK apartment through Prasanth. The entire process was smooth, transparent, and he handled all the legal work too. Saved nearly ₹13 lakhs compared to what the builder was quoting directly!',
      rating: 5,
      initials: 'PT',
      color: 'from-pink-500 to-rose-600',
    },
    {
      name: 'Dr. Anil Dubey',
      role: 'Doctor · Adhartal, Jabalpur',
      text: 'I was very skeptical about buying a plot but Prasanth ji personally verified every document. His honesty and dedication is rare in this field. Highly recommended to anyone in MP looking for property.',
      rating: 5,
      initials: 'AD',
      color: 'from-emerald-500 to-teal-600',
    },
    {
      name: 'Meera Patel',
      role: 'Homemaker · Suhagi, Jabalpur',
      text: 'We purchased our dream bungalow through Prasanth. From the first site visit to the final registration, he treated us like family. Even after 2 years, he still helps us with property matters!',
      rating: 5,
      initials: 'MP',
      color: 'from-amber-500 to-orange-600',
    },
    {
      name: 'Vikram Singh',
      role: 'Retired Officer · Garha, Jabalpur',
      text: 'Sold my ancestral property through Prasanth Dhurwey. Got 25% more than other agents quoted. His negotiation skills are phenomenal and he kept everything completely transparent.',
      rating: 5,
      initials: 'VS',
      color: 'from-purple-500 to-indigo-600',
    },
    {
      name: 'Sunita Jain',
      role: 'Entrepreneur · Wright Town, Jabalpur',
      text: 'Third property I have bought through Prasanth. Each time, the experience has been exceptional. He genuinely cares about his clients and only suggests what is best for them. Jabalpur is lucky to have him.',
      rating: 5,
      initials: 'SJ',
      color: 'from-red-500 to-red-700',
    },
  ];

  return (
    <section id="reviews" className="py-24 bg-gradient-to-b from-amber-50/50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block text-amber-600 text-xs font-bold tracking-[0.3em] uppercase mb-3">
            — Client Reviews —
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            What Jabalpur
            <span className="text-amber-600 italic font-light"> Says About Me</span>
          </h2>
          <div className="flex items-center justify-center gap-3 mt-6">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-7 h-7 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <span className="font-serif text-2xl font-bold text-slate-900">4.9</span>
            <span className="text-slate-600">· Based on 487 reviews</span>
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.map((r, i) => (
            <div
              key={i}
              className="group bg-white rounded-3xl p-7 shadow-sm hover:shadow-2xl border border-slate-100 transition-all hover:-translate-y-1 relative"
            >
              {/* Quote icon */}
              <div className="absolute top-5 right-5 text-amber-200 group-hover:text-amber-300 transition-colors">
                <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
              </div>

              <div className="flex gap-1 mb-4">
                {[...Array(r.rating)].map((_, idx) => (
                  <svg key={idx} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>

              <p className="text-slate-700 leading-relaxed mb-6 italic">"{r.text}"</p>

              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div
                  className={`w-12 h-12 rounded-full bg-gradient-to-br ${r.color} flex items-center justify-center text-white font-bold shadow-md`}
                >
                  {r.initials}
                </div>
                <div>
                  <div className="font-bold text-slate-900">{r.name}</div>
                  <div className="text-xs text-slate-500">{r.role}</div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 px-8 py-4 bg-white rounded-full shadow-lg border border-slate-100">
            <div className="flex items-center gap-1">
              <span className="text-2xl">🏆</span>
              <span className="font-bold text-slate-900">Top Rated</span>
            </div>
            <div className="w-px h-6 bg-slate-300"></div>
            <div className="text-sm text-slate-600">
              Best Real Estate Consultant in Jabalpur · 2022, 2023, 2024
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

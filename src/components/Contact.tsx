import { useState } from 'react';

export default function Contact() {
  const [form, setForm] = useState({ name: '', phone: '', email: '', requirement: '' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
    setForm({ name: '', phone: '', email: '', requirement: '' });
  };

  return (
    <section id="contact" className="py-24 bg-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <img
          src="https://images.pexels.com/photos/15210314/pexels-photo-15210314.jpeg?auto=compress&cs=tinysrgb&w=2000"
          alt=""
          className="w-full h-full object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-slate-900 via-slate-900/95 to-slate-900"></div>

      <div className="relative max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left - info */}
          <div>
            <div className="inline-block text-amber-400 text-xs font-bold tracking-[0.3em] uppercase mb-3">
              — Let's Talk —
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
              Ready to Find
              <span className="block text-amber-400 italic font-light">Your Dream Property?</span>
            </h2>
            <p className="text-slate-300 text-lg mb-10 leading-relaxed">
              Book a free consultation with Prasanth Dhurwey today. Get personalized property
              recommendations based on your budget and preferences.
            </p>

            <div className="space-y-5">
              <a
                href="tel:+919876543210"
                className="flex items-center gap-5 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-500 flex items-center justify-center group-hover:bg-amber-400 transition-colors shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-amber-400 uppercase tracking-wider">Call Directly</div>
                  <div className="text-white text-xl font-bold group-hover:text-amber-400 transition-colors">
                    +91 98765 43210
                  </div>
                </div>
              </a>

              <a
                href="mailto:prasanth.dhurwey@gmail.com"
                className="flex items-center gap-5 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-amber-500 flex items-center justify-center group-hover:bg-amber-400 transition-colors shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-amber-400 uppercase tracking-wider">Email</div>
                  <div className="text-white text-xl font-bold group-hover:text-amber-400 transition-colors">
                    prasanth.dhurwey@gmail.com
                  </div>
                </div>
              </a>

              <div className="flex items-center gap-5">
                <div className="w-14 h-14 rounded-2xl bg-amber-500 flex items-center justify-center shadow-lg">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <div className="text-xs text-amber-400 uppercase tracking-wider">Office</div>
                  <div className="text-white text-lg font-bold leading-snug">
                    2nd Floor, Shree Tower<br/>
                    Napier Town, Jabalpur, M.P. 482001
                  </div>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="mt-10 pt-8 border-t border-slate-700">
              <div className="text-xs text-amber-400 uppercase tracking-wider mb-4">Follow Prasanth</div>
              <div className="flex gap-3">
                {['facebook', 'instagram', 'linkedin', 'youtube', 'whatsapp'].map((s) => (
                  <a
                    key={s}
                    href="#"
                    className="w-11 h-11 rounded-full bg-white/5 hover:bg-amber-500 border border-white/10 flex items-center justify-center text-white transition-all"
                    aria-label={s}
                  >
                    {s === 'facebook' && <span className="font-bold">f</span>}
                    {s === 'instagram' && <span className="font-bold text-sm">IG</span>}
                    {s === 'linkedin' && <span className="font-bold text-sm">in</span>}
                    {s === 'youtube' && <span className="font-bold text-sm">▶</span>}
                    {s === 'whatsapp' && <span className="font-bold text-sm">💬</span>}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right - form */}
          <div className="bg-white rounded-3xl p-8 md:p-10 shadow-2xl">
            <div className="text-amber-600 text-xs font-bold tracking-[0.25em] uppercase mb-2">
              Get Free Consultation
            </div>
            <h3 className="font-serif text-3xl font-bold text-slate-900 mb-6">
              Tell Me Your Requirement
            </h3>

            {sent ? (
              <div className="text-center py-10">
                <div className="w-20 h-20 mx-auto rounded-full bg-emerald-100 flex items-center justify-center mb-4">
                  <svg className="w-10 h-10 text-emerald-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <h4 className="font-serif text-2xl font-bold text-slate-900 mb-2">Thank You!</h4>
                <p className="text-slate-600">Prasanth will call you back within 30 minutes.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition"
                    placeholder="Your name"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Phone</label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition"
                      placeholder="+91 98xxx xxxxx"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-2">Email</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition"
                      placeholder="you@email.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-slate-700 mb-2">Your Requirement</label>
                  <textarea
                    required
                    rows={4}
                    value={form.requirement}
                    onChange={(e) => setForm({ ...form, requirement: e.target.value })}
                    className="w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none transition resize-none"
                    placeholder="e.g., Looking for a 3BHK apartment in Vijay Nagar under 80 lakhs..."
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-slate-900 hover:bg-amber-500 text-white font-bold rounded-xl shadow-lg transition-colors flex items-center justify-center gap-2"
                >
                  Send My Requirement
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </button>
                <p className="text-xs text-slate-500 text-center">
                  🔒 Your information is 100% safe and confidential.
                </p>
              </form>
            )}
          </div>
        </div>

        {/* Google Map */}
        <div className="mt-16 rounded-3xl overflow-hidden border border-slate-700 shadow-2xl">
          <div className="bg-slate-800 px-6 py-4 flex items-center gap-3">
            <svg className="w-5 h-5 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="text-white font-semibold">Find Our Office in Jabalpur</span>
          </div>
          <iframe
            title="Prasanth Dhurwey Office Location - Jabalpur"
            src="https://www.google.com/maps?q=Napier+Town,+Jabalpur,+Madhya+Pradesh&output=embed"
            width="100%"
            height="380"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </section>
  );
}

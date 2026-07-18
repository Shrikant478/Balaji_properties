import { useState } from 'react';

const faqs = [
  {
    q: 'How does Prasanth Dhurwey help me get the best deal?',
    a: 'With 15+ years of direct builder relationships in Jabalpur, Prasanth negotiates prices 10-20% below market rate and gives you access to pre-launch and off-market deals not listed anywhere else.',
  },
  {
    q: 'Are all properties legally verified?',
    a: 'Yes. Every property listed goes through a strict 27-point legal verification process covering title deed, encumbrance certificate, RERA registration, and municipal approvals before it reaches you.',
  },
  {
    q: 'Do you charge any brokerage or hidden fees?',
    a: 'Complete transparency is our promise. All charges are discussed upfront in writing before any transaction — there are zero hidden fees, ever.',
  },
  {
    q: 'Can you help me sell my existing property in Jabalpur?',
    a: 'Absolutely. We provide free property valuation, professional photography, marketing across our buyer network, and handle negotiations to get you the best possible resale price.',
  },
  {
    q: 'Do you assist with home loans and paperwork?',
    a: 'Yes, we have tie-ups with leading banks and NBFCs in Jabalpur for quick home loan approvals, and our team manages all registration and documentation on your behalf.',
  },
  {
    q: 'Which areas in Jabalpur do you operate in?',
    a: 'We actively deal in Vijay Nagar, Napier Town, Adhartal, Suhagi, Garha, Panagar, Wright Town, Russel Chowk and all major developing localities across Jabalpur, Madhya Pradesh.',
  },
  {
    q: 'How quickly can I schedule a site visit?',
    a: 'Most site visits can be arranged within 24-48 hours of your enquiry. Just fill out the contact form or call/WhatsApp us directly.',
  },
];

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-gradient-to-b from-white to-slate-50">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-block text-amber-600 text-xs font-bold tracking-[0.3em] uppercase mb-3">
            — Got Questions? —
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Frequently Asked Questions
          </h2>
          <p className="text-slate-600 text-lg">
            Everything you need to know before working with Prasanth Dhurwey.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((item, idx) => (
            <div
              key={idx}
              className={`border rounded-2xl overflow-hidden transition-all ${
                open === idx ? 'border-amber-300 shadow-lg bg-white' : 'border-slate-200 bg-white'
              }`}
            >
              <button
                onClick={() => setOpen(open === idx ? null : idx)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className="font-semibold text-slate-900">{item.q}</span>
                <span
                  className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    open === idx ? 'bg-amber-500 text-white rotate-45' : 'bg-slate-100 text-slate-600'
                  }`}
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4v16m8-8H4" />
                  </svg>
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ${
                  open === idx ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-slate-600 leading-relaxed">{item.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center p-8 bg-slate-900 rounded-3xl">
          <h3 className="font-serif text-2xl font-bold text-white mb-2">Still have questions?</h3>
          <p className="text-slate-300 mb-6">Talk directly to Prasanth for personalized guidance.</p>
          <a
            href="#contact"
            className="inline-block px-8 py-3.5 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-full transition-colors"
          >
            Ask Your Question
          </a>
        </div>
      </div>
    </section>
  );
}

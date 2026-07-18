import { useState } from 'react';
import type { SearchFilters } from '../App';

const locations = ['All', 'Vijay Nagar', 'Napier Town', 'Adhartal', 'Russel Chowk', 'Suhagi', 'Panagar'];
const types = ['All', 'Residential', 'Commercial', 'Plot'];
const budgets = ['All Budgets', 'Under ₹50L', '₹50L - ₹1Cr', '₹1Cr - ₹2Cr', 'Above ₹2Cr'];

interface HeroProps {
  onSearch: (filters: SearchFilters) => void;
}

export default function Hero({ onSearch }: HeroProps) {
  const [type, setType] = useState('All');
  const [location, setLocation] = useState('All');
  const [budget, setBudget] = useState('All Budgets');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch({ type, location, budget });
    document.getElementById('properties')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div className="absolute inset-0">
        <img
          src="https://images.pexels.com/photos/8082322/pexels-photo-8082322.jpeg?auto=compress&cs=tinysrgb&w=2000"
          alt="Luxury property"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-blue-900/80"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
      </div>

      {/* Decorative accent */}
      <div className="absolute top-24 right-10 w-72 h-72 bg-amber-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-24 left-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"></div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-32 pb-16 text-center">
        <div className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-amber-300 text-xs font-semibold tracking-[0.25em] uppercase mb-8">
          <span className="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
          #1 Real Estate Expert · Jabalpur, M.P.
        </div>

        <h1 className="font-serif text-white text-5xl md:text-7xl lg:text-8xl font-bold leading-[1.05] mb-6 tracking-tight">
          Find Your
          <span className="block text-amber-400 italic font-light">Dream Property</span>
          With Prasanth
        </h1>

        <p className="max-w-2xl mx-auto text-slate-200 text-lg md:text-xl mb-10 leading-relaxed">
          Your trusted partner in Jabalpur, Madhya Pradesh for premium residential,
          commercial & plot deals. Over <span className="text-amber-400 font-semibold">500+ happy clients</span> and counting.
        </p>

        {/* Search Bar */}
        <form
          onSubmit={handleSearch}
          className="max-w-4xl mx-auto bg-white/95 backdrop-blur-lg rounded-2xl md:rounded-full shadow-2xl p-3 flex flex-col md:flex-row gap-2 mb-8"
        >
          <select
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="flex-1 px-5 py-3 rounded-full text-slate-700 text-sm font-medium bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
          >
            {types.map((t) => (
              <option key={t} value={t}>
                {t === 'All' ? 'Property Type' : t}
              </option>
            ))}
          </select>
          <div className="hidden md:block w-px bg-slate-200"></div>
          <select
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            className="flex-1 px-5 py-3 rounded-full text-slate-700 text-sm font-medium bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
          >
            {locations.map((l) => (
              <option key={l} value={l}>
                {l === 'All' ? 'Location' : l}
              </option>
            ))}
          </select>
          <div className="hidden md:block w-px bg-slate-200"></div>
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="flex-1 px-5 py-3 rounded-full text-slate-700 text-sm font-medium bg-slate-50 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
          >
            {budgets.map((b) => (
              <option key={b} value={b}>
                {b}
              </option>
            ))}
          </select>
          <button
            type="submit"
            className="px-8 py-3 bg-amber-500 hover:bg-amber-400 text-slate-900 font-bold rounded-full transition-colors flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            Search
          </button>
        </form>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#properties"
            className="group px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold rounded-full transition-all flex items-center gap-2"
          >
            Explore All Deals
            <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
          <a
            href="#contact"
            className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/30 text-white font-semibold rounded-full transition-all"
          >
            Book Consultation
          </a>
        </div>

        {/* Trust badges */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          {[
            { num: '500+', label: 'Happy Families' },
            { num: '1200+', label: 'Deals Closed' },
            { num: '15+', label: 'Years Experience' },
            { num: '4.9★', label: 'Client Rating' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-5"
            >
              <div className="font-serif text-3xl md:text-4xl font-bold text-amber-400">{stat.num}</div>
              <div className="text-xs md:text-sm text-slate-300 mt-1 tracking-wide">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/60 text-xs tracking-widest flex flex-col items-center gap-2">
        SCROLL
        <div className="w-px h-10 bg-gradient-to-b from-white/60 to-transparent"></div>
      </div>
    </section>
  );
}

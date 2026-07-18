import { useEffect, useMemo, useState } from 'react';
import type { SearchFilters } from '../App';

interface Property {
  id: number;
  title: string;
  location: string;
  area_: string;
  price: string;
  oldPrice?: string;
  priceValue: number; // in lakhs
  type: string;
  beds?: number;
  baths?: number;
  area: string;
  image: string;
  tag: string;
  tagColor: string;
  description: string;
  amenities: string[];
}

const properties: Property[] = [
  {
    id: 1,
    title: 'Luxury Villa in Vijay Nagar',
    location: 'Vijay Nagar, Jabalpur',
    area_: 'Vijay Nagar',
    price: '₹1.85 Cr',
    oldPrice: '₹2.10 Cr',
    priceValue: 185,
    type: 'Residential',
    beds: 5,
    baths: 4,
    area: '3200 sq.ft',
    image: 'https://images.pexels.com/photos/16573669/pexels-photo-16573669.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'HOT DEAL',
    tagColor: 'bg-red-500',
    description:
      'A stunning 5BHK luxury villa featuring modern architecture, landscaped gardens, and premium interiors. Located in the most sought-after gated community of Vijay Nagar, this home offers privacy, security, and unmatched style.',
    amenities: ['24/7 Security', 'Private Garden', 'Modular Kitchen', 'Covered Parking (3)', 'Power Backup', 'Servant Quarters'],
  },
  {
    id: 2,
    title: '3BHK Premium Apartment',
    location: 'Napier Town, Jabalpur',
    area_: 'Napier Town',
    price: '₹72 L',
    oldPrice: '₹85 L',
    priceValue: 72,
    type: 'Residential',
    beds: 3,
    baths: 3,
    area: '1650 sq.ft',
    image: 'https://images.pexels.com/photos/7546648/pexels-photo-7546648.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: '15% OFF',
    tagColor: 'bg-amber-500',
    description:
      'Spacious 3BHK apartment in the heart of Napier Town with excellent connectivity to schools, hospitals, and markets. Comes with premium fittings and a dedicated clubhouse for residents.',
    amenities: ['Clubhouse', 'Lift Access', 'Children Play Area', 'Reserved Parking', 'CCTV Surveillance'],
  },
  {
    id: 3,
    title: 'Modern Duplex House',
    location: 'Adhartal, Jabalpur',
    area_: 'Adhartal',
    price: '₹95 L',
    priceValue: 95,
    type: 'Residential',
    beds: 4,
    baths: 3,
    area: '2400 sq.ft',
    image: 'https://images.pexels.com/photos/8082328/pexels-photo-8082328.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'NEW LAUNCH',
    tagColor: 'bg-emerald-500',
    description:
      'Brand new duplex home with contemporary design, double-height living room, and a private terrace. Situated in a rapidly developing part of Adhartal close to the ring road.',
    amenities: ['Private Terrace', 'Double Height Hall', 'Solar Panels', 'Garden Space', 'Ample Parking'],
  },
  {
    id: 4,
    title: 'Commercial Office Space',
    location: 'Russel Chowk, Jabalpur',
    area_: 'Russel Chowk',
    price: '₹1.20 Cr',
    priceValue: 120,
    type: 'Commercial',
    area: '2000 sq.ft',
    image: 'https://images.pexels.com/photos/1313534/pexels-photo-1313534.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'PRIME',
    tagColor: 'bg-blue-600',
    description:
      'Premium commercial office space in the busiest business district of Jabalpur. Perfect for corporate offices, showrooms, or retail outlets with high footfall potential.',
    amenities: ['High Street Visibility', 'Elevator', 'Central AC Ready', '24/7 Access', 'Ample Parking'],
  },
  {
    id: 5,
    title: 'Premium Bungalow',
    location: 'Suhagi, Jabalpur',
    area_: 'Suhagi',
    price: '₹2.40 Cr',
    oldPrice: '₹2.75 Cr',
    priceValue: 240,
    type: 'Residential',
    beds: 6,
    baths: 5,
    area: '4500 sq.ft',
    image: 'https://images.pexels.com/photos/8082322/pexels-photo-8082322.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'LUXURY',
    tagColor: 'bg-purple-600',
    description:
      'An expansive 6BHK bungalow set on a large plot with resort-style amenities including a private pool, home theatre, and landscaped lawns. The pinnacle of luxury living in Jabalpur.',
    amenities: ['Private Pool', 'Home Theatre', 'Landscaped Lawn', 'Guest House', '4-Car Garage', 'Smart Home'],
  },
  {
    id: 6,
    title: 'Residential Plot · 2400 sqft',
    location: 'Panagar, Jabalpur',
    area_: 'Panagar',
    price: '₹28 L',
    oldPrice: '₹35 L',
    priceValue: 28,
    type: 'Plot',
    area: '2400 sq.ft',
    image: 'https://images.pexels.com/photos/4525178/pexels-photo-4525178.jpeg?auto=compress&cs=tinysrgb&w=1200',
    tag: 'BEST VALUE',
    tagColor: 'bg-emerald-600',
    description:
      'Clear-titled residential plot in the emerging locality of Panagar, ideal for building your dream home. Close to the upcoming smart city development zone with excellent future appreciation potential.',
    amenities: ['Clear Title', 'Gated Layout', 'Wide Roads', 'Water & Electricity Line', 'Near Highway'],
  },
];

const typeFilters = ['All', 'Residential', 'Commercial', 'Plot'];
const budgetFilters = [
  { label: 'All Budgets', min: 0, max: Infinity },
  { label: 'Under ₹50L', min: 0, max: 50 },
  { label: '₹50L - ₹1Cr', min: 50, max: 100 },
  { label: '₹1Cr - ₹2Cr', min: 100, max: 200 },
  { label: 'Above ₹2Cr', min: 200, max: Infinity },
];

interface PropertiesProps {
  filters: SearchFilters;
}

export default function Properties({ filters }: PropertiesProps) {
  const [active, setActive] = useState('All');
  const [budget, setBudget] = useState(budgetFilters[0].label);
  const [favorites, setFavorites] = useState<number[]>([]);
  const [selected, setSelected] = useState<Property | null>(null);
  const [sort, setSort] = useState('default');

  useEffect(() => {
    if (filters.type) setActive(filters.type);
    if (filters.budget) setBudget(filters.budget);
  }, [filters]);

  const toggleFavorite = (id: number) => {
    setFavorites((prev) => (prev.includes(id) ? prev.filter((f) => f !== id) : [...prev, id]));
  };

  const filtered = useMemo(() => {
    const budgetRange = budgetFilters.find((b) => b.label === budget) ?? budgetFilters[0];
    let result = properties.filter((p) => {
      const matchType = active === 'All' || p.type === active;
      const matchLocation =
        !filters.location || filters.location === 'All' || p.area_ === filters.location;
      const matchBudget = p.priceValue >= budgetRange.min && p.priceValue <= budgetRange.max;
      return matchType && matchLocation && matchBudget;
    });

    if (sort === 'low') result = [...result].sort((a, b) => a.priceValue - b.priceValue);
    if (sort === 'high') result = [...result].sort((a, b) => b.priceValue - a.priceValue);

    return result;
  }, [active, budget, filters, sort]);

  return (
    <section id="properties" className="py-24 bg-gradient-to-b from-slate-50 to-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-block text-amber-600 text-xs font-bold tracking-[0.3em] uppercase mb-3">
            — Exclusive Deals —
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Handpicked Properties
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-lg">
            Curated deals by Prasanth Dhurwey — verified, premium, and priced below market value.
          </p>
        </div>

        {/* Filter tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-6">
          {typeFilters.map((f) => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
                active === f
                  ? 'bg-slate-900 text-white shadow-lg'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-slate-400'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Secondary filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          <select
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="px-4 py-2 rounded-full text-sm border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
          >
            {budgetFilters.map((b) => (
              <option key={b.label} value={b.label}>
                {b.label}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="px-4 py-2 rounded-full text-sm border border-slate-200 bg-white text-slate-700 focus:outline-none focus:ring-2 focus:ring-amber-400 cursor-pointer"
          >
            <option value="default">Sort: Featured</option>
            <option value="low">Price: Low to High</option>
            <option value="high">Price: High to Low</option>
          </select>

          {favorites.length > 0 && (
            <span className="px-4 py-2 rounded-full text-sm bg-red-50 text-red-600 border border-red-200 flex items-center gap-1.5">
              ❤️ {favorites.length} Shortlisted
            </span>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-slate-500">
            <div className="text-5xl mb-4">🏠</div>
            No properties match your filters. Try adjusting your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filtered.map((p) => (
              <article
                key={p.id}
                className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-2xl border border-slate-100 transition-all hover:-translate-y-1"
              >
                <div
                  className="relative h-64 overflow-hidden cursor-pointer"
                  onClick={() => setSelected(p)}
                >
                  <img
                    src={p.image}
                    alt={p.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className={`${p.tagColor} text-white text-[10px] font-bold tracking-wider px-3 py-1.5 rounded-full shadow-lg`}>
                      {p.tag}
                    </span>
                    <span className="bg-white/90 backdrop-blur text-slate-800 text-[10px] font-bold tracking-wider px-3 py-1.5 rounded-full">
                      {p.type}
                    </span>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(p.id);
                    }}
                    className={`absolute top-4 right-4 w-10 h-10 backdrop-blur rounded-full flex items-center justify-center transition-colors ${
                      favorites.includes(p.id)
                        ? 'bg-red-500 text-white'
                        : 'bg-white/90 text-slate-700 hover:bg-amber-500 hover:text-white'
                    }`}
                  >
                    <svg className="w-5 h-5" fill={favorites.includes(p.id) ? 'currentColor' : 'none'} stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                    </svg>
                  </button>
                </div>

                <div className="p-6">
                  <div className="flex items-center gap-1 text-slate-500 text-sm mb-2">
                    <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {p.location}
                  </div>

                  <h3
                    onClick={() => setSelected(p)}
                    className="font-serif text-xl font-bold text-slate-900 mb-4 group-hover:text-amber-600 transition-colors cursor-pointer"
                  >
                    {p.title}
                  </h3>

                  <div className="flex items-center gap-4 pb-4 mb-4 border-b border-slate-100 text-sm text-slate-600">
                    {p.beds && (
                      <div className="flex items-center gap-1.5">
                        <span>🛏️</span>
                        <span>{p.beds} Beds</span>
                      </div>
                    )}
                    {p.baths && (
                      <div className="flex items-center gap-1.5">
                        <span>🛁</span>
                        <span>{p.baths} Baths</span>
                      </div>
                    )}
                    <div className="flex items-center gap-1.5">
                      <span>📐</span>
                      <span>{p.area}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="text-2xl font-bold text-slate-900">{p.price}</div>
                      {p.oldPrice && (
                        <div className="text-sm text-slate-400 line-through">{p.oldPrice}</div>
                      )}
                    </div>
                    <button
                      onClick={() => setSelected(p)}
                      className="px-5 py-2.5 bg-slate-900 hover:bg-amber-500 text-white text-sm font-semibold rounded-full transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="text-center mt-12">
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white border-2 border-slate-900 hover:bg-slate-900 hover:text-white text-slate-900 font-bold rounded-full transition-all"
          >
            View All 200+ Properties
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
            </svg>
          </a>
        </div>
      </div>

      {/* Property Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[100] bg-black/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-white rounded-3xl max-w-3xl w-full my-8 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative h-72 md:h-96">
              <img src={selected.image} alt={selected.title} className="w-full h-full object-cover" />
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white flex items-center justify-center"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
              <span className={`absolute top-4 left-4 ${selected.tagColor} text-white text-xs font-bold tracking-wider px-3 py-1.5 rounded-full`}>
                {selected.tag}
              </span>
            </div>

            <div className="p-6 md:p-8">
              <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
                <div>
                  <h3 className="font-serif text-2xl md:text-3xl font-bold text-slate-900 mb-1">
                    {selected.title}
                  </h3>
                  <div className="flex items-center gap-1 text-slate-500 text-sm">
                    <svg className="w-4 h-4 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                    </svg>
                    {selected.location}
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-slate-900">{selected.price}</div>
                  {selected.oldPrice && (
                    <div className="text-sm text-slate-400 line-through">{selected.oldPrice}</div>
                  )}
                </div>
              </div>

              <div className="flex items-center gap-6 py-4 mb-4 border-y border-slate-100 text-sm text-slate-600">
                {selected.beds && <div>🛏️ <strong>{selected.beds}</strong> Beds</div>}
                {selected.baths && <div>🛁 <strong>{selected.baths}</strong> Baths</div>}
                <div>📐 <strong>{selected.area}</strong></div>
                <div>🏷️ <strong>{selected.type}</strong></div>
              </div>

              <p className="text-slate-600 leading-relaxed mb-6">{selected.description}</p>

              <h4 className="font-bold text-slate-900 mb-3">Amenities</h4>
              <div className="flex flex-wrap gap-2 mb-8">
                {selected.amenities.map((a) => (
                  <span key={a} className="px-3 py-1.5 bg-amber-50 text-amber-700 text-xs font-medium rounded-full border border-amber-100">
                    ✓ {a}
                  </span>
                ))}
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href="#contact"
                  onClick={() => setSelected(null)}
                  className="flex-1 text-center py-3.5 bg-slate-900 hover:bg-amber-500 text-white font-bold rounded-xl transition-colors"
                >
                  Enquire About This Property
                </a>
                <a
                  href="https://wa.me/919876543210"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center py-3.5 bg-emerald-500 hover:bg-emerald-600 text-white font-bold rounded-xl transition-colors"
                >
                  WhatsApp Prasanth
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

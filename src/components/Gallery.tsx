import { useState } from 'react';

const images = [
  {
    src: 'https://images.pexels.com/photos/16573669/pexels-photo-16573669.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'Luxury Villa Exterior — Vijay Nagar',
  },
  {
    src: 'https://images.pexels.com/photos/36573009/pexels-photo-36573009.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'Modern Kitchen Interiors',
  },
  {
    src: 'https://images.pexels.com/photos/16880932/pexels-photo-16880932.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'Master Bedroom Suite',
  },
  {
    src: 'https://images.pexels.com/photos/7546648/pexels-photo-7546648.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'Premium Apartment Living Room',
  },
  {
    src: 'https://images.pexels.com/photos/8082328/pexels-photo-8082328.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'Modern Duplex — Adhartal',
  },
  {
    src: 'https://images.pexels.com/photos/5077742/pexels-photo-5077742.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'Private Pool & Balcony View',
  },
  {
    src: 'https://images.pexels.com/photos/954539/pexels-photo-954539.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'Elegant Bathroom Design',
  },
  {
    src: 'https://images.pexels.com/photos/1313534/pexels-photo-1313534.jpeg?auto=compress&cs=tinysrgb&w=1200',
    caption: 'Commercial Space — Russel Chowk',
  },
];

export default function Gallery() {
  const [lightbox, setLightbox] = useState<number | null>(null);

  const showPrev = () => setLightbox((i) => (i === null ? null : (i - 1 + images.length) % images.length));
  const showNext = () => setLightbox((i) => (i === null ? null : (i + 1) % images.length));

  return (
    <section id="gallery" className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-14">
          <div className="inline-block text-amber-600 text-xs font-bold tracking-[0.3em] uppercase mb-3">
            — Visual Tour —
          </div>
          <h2 className="font-serif text-4xl md:text-5xl font-bold text-slate-900 mb-4">
            Property Gallery
          </h2>
          <p className="max-w-2xl mx-auto text-slate-600 text-lg">
            A glimpse into the premium homes and spaces we've helped families discover.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {images.map((img, idx) => (
            <button
              key={idx}
              onClick={() => setLightbox(idx)}
              className={`group relative overflow-hidden rounded-2xl ${
                idx === 0 ? 'col-span-2 row-span-2' : ''
              }`}
              style={{ aspectRatio: idx === 0 ? '1/1' : '1/1' }}
            >
              <img
                src={img.src}
                alt={img.caption}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/0 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">
                <span className="text-white text-sm font-medium">{img.caption}</span>
              </div>
              <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/20 backdrop-blur opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightbox(null)}
        >
          <button
            onClick={() => setLightbox(null)}
            className="absolute top-6 right-6 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <button
            onClick={(e) => { e.stopPropagation(); showPrev(); }}
            className="absolute left-4 md:left-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          <div className="max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <img
              src={images[lightbox].src}
              alt={images[lightbox].caption}
              className="w-full max-h-[75vh] object-contain rounded-2xl"
            />
            <p className="text-center text-white mt-4 font-medium">{images[lightbox].caption}</p>
            <p className="text-center text-slate-400 text-sm mt-1">{lightbox + 1} / {images.length}</p>
          </div>

          <button
            onClick={(e) => { e.stopPropagation(); showNext(); }}
            className="absolute right-4 md:right-8 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      )}
    </section>
  );
}

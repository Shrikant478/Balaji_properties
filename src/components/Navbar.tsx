import { useState } from 'react';

interface NavbarProps {
  scrolled: boolean;
}

export default function Navbar({ scrolled }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { href: '#home', label: 'Home' },
    { href: '#properties', label: 'Deals' },
    { href: '#gallery', label: 'Gallery' },
    { href: '#emi-calculator', label: 'EMI Calc' },
    { href: '#about', label: 'About' },
    { href: '#reviews', label: 'Reviews' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        <a href="#home" className="flex items-center gap-3 group">
          <img
            src="/logo.png"
            alt="Prasanth Dhurwey Logo"
            className="h-12 w-auto drop-shadow-md"
          />
          <div className="hidden sm:block">
            <div
              className={`font-serif text-xl font-bold tracking-wide leading-tight ${
                scrolled ? 'text-slate-900' : 'text-white'
              }`}
            >
              Prasanth Dhurwey
            </div>
            <div
              className={`text-[10px] tracking-[0.25em] uppercase ${
                scrolled ? 'text-amber-600' : 'text-amber-300'
              }`}
            >
              Real Estate · Jabalpur
            </div>
          </div>
        </a>

        <div className="hidden xl:flex items-center gap-6">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors hover:text-amber-500 ${
                scrolled ? 'text-slate-800' : 'text-white'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href="#contact"
            className="px-6 py-2.5 bg-amber-500 hover:bg-amber-600 text-white text-sm font-semibold rounded-full shadow-md hover:shadow-xl transition-all whitespace-nowrap"
          >
            Get a Deal
          </a>
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`xl:hidden p-2 ${scrolled ? 'text-slate-900' : 'text-white'}`}
          aria-label="Menu"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {menuOpen && (
        <div className="xl:hidden bg-white shadow-xl mt-3 mx-6 rounded-xl overflow-hidden max-h-[80vh] overflow-y-auto">
          <div className="flex flex-col py-4">
            {links.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-6 py-3 text-slate-800 hover:bg-amber-50 hover:text-amber-600 font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mx-6 my-3 px-6 py-3 bg-amber-500 text-white text-center font-semibold rounded-full"
            >
              Get a Deal
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

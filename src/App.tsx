import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Properties from './components/Properties';
import Gallery from './components/Gallery';
import EMICalculator from './components/EMICalculator';
import About from './components/About';
import WhyChoose from './components/WhyChoose';
import MarketInsights from './components/MarketInsights';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import FloatingButtons from './components/FloatingButtons';

export interface SearchFilters {
  type: string;
  location: string;
  budget: string;
}

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [searchFilters, setSearchFilters] = useState<SearchFilters>({
    type: 'All',
    location: 'All',
    budget: 'All Budgets',
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      <Navbar scrolled={scrolled} />
      <Hero onSearch={setSearchFilters} />
      <Stats />
      <Properties filters={searchFilters} />
      <Gallery />
      <EMICalculator />
      <About />
      <WhyChoose />
      <MarketInsights />
      <Testimonials />
      <FAQ />
      <Contact />
      <Footer />
      <FloatingButtons />
    </div>
  );
}

export default App;

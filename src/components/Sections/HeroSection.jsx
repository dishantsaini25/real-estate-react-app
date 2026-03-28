import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import SearchForm from './SearchForm';
import { properties, agents, locationsData } from '../../data/data';

const HeroSection = () => {
  const slides = [
    'https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg?auto=compress&cs=tinysrgb&w=1600',
    'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1600',
  ];
  
  const [currentSlide, setCurrentSlide] = useState(0);
  const [searchParams, setSearchParams] = useState({
    keyword: '',
    propertyType: 'any',
    location: 'any',
    minBudget: 'any',
    maxBudget: 'any',
    listingType: 'sale',
    readyToMove: false
  });

  // State for animated counters
  const [counts, setCounts] = useState({
    properties: 0,
    agents: 0,
    cities: 0,
    rating: 0
  });
  
  const [hasAnimated, setHasAnimated] = useState(false);
  const statsRef = useRef(null);
  const navigate = useNavigate();

  // Target values from actual data
  const targetValues = {
    properties: properties.length,
    agents: agents.length,
    cities: locationsData.length,
    rating: 9.2
  };

  // Animate counter function
  const animateNumbers = () => {
    const duration = 2000; // 2 seconds
    const stepTime = 20; // 20ms per step
    const steps = duration / stepTime;
    
    let step = 0;
    const interval = setInterval(() => {
      step++;
      const progress = step / steps;
      
      setCounts({
        properties: Math.min(Math.floor(targetValues.properties * progress), targetValues.properties),
        agents: Math.min(Math.floor(targetValues.agents * progress), targetValues.agents),
        cities: Math.min(Math.floor(targetValues.cities * progress), targetValues.cities),
        rating: Math.min(Number((targetValues.rating * progress).toFixed(1)), targetValues.rating)
      });
      
      if (step >= steps) {
        clearInterval(interval);
        setCounts({
          properties: targetValues.properties,
          agents: targetValues.agents,
          cities: targetValues.cities,
          rating: targetValues.rating
        });
      }
    }, stepTime);
  };

  // Intersection Observer for scroll animation
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
            animateNumbers();
          }
        });
      },
      { threshold: 0.3 }
    );

    if (statsRef.current) {
      observer.observe(statsRef.current);
    }

    return () => {
      if (statsRef.current) {
        observer.unobserve(statsRef.current);
      }
    };
  }, [hasAnimated]);

  useEffect(() => {
    if (slides.length <= 1) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 7000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleSearch = (e) => {
    e.preventDefault();
    sessionStorage.setItem('searchParams', JSON.stringify(searchParams));
    navigate('/properties');
  };

  const updateSearchParam = (key, value) => {
    setSearchParams(prev => ({ ...prev, [key]: value }));
  };

  return (
    <section className="relative min-h-[90vh] text-white">
      {/* Background Slider */}
      <div className="absolute inset-0 overflow-hidden">
        {slides.map((slide, index) => (
          <div
            key={index}
            className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ${
              index === currentSlide ? 'opacity-100' : 'opacity-0'
            }`}
            style={{ backgroundImage: `url(${slide})` }}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 to-black/55" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Left Content */}
          <div>
            <span className="inline-block px-3 py-1 bg-[#FF3C5F]/20 text-[#FF3C5F] rounded-full text-xs font-semibold mb-4 animate-pulse">
              Premium real estate in India
            </span>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              Find your next
              <span className="border-b-4 border-[#FF3C5F] mx-2 inline-block">home</span>
              <br />with confidence
            </h1>
            <p className="text-lg text-gray-200 mb-6">
              Browse verified properties, rentals and investments in prime locations across major Indian cities.
            </p>
            <div className="flex flex-wrap gap-4 mb-8">
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <span className="text-[#FF3C5F] text-xl">✓</span>
                <span className="text-sm">Verified owners</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <span className="text-[#FF3C5F] text-xl">✓</span>
                <span className="text-sm">Smart filters</span>
              </div>
              <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2">
                <span className="text-[#FF3C5F] text-xl">✓</span>
                <span className="text-sm">24/7 support</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm hidden md:block">
              <li className="flex items-center gap-2"><span className="text-[#FF3C5F] text-lg">•</span> Verified owners and agents only</li>
              <li className="flex items-center gap-2"><span className="text-[#FF3C5F] text-lg">•</span> Smart filters for faster search</li>
              <li className="flex items-center gap-2"><span className="text-[#FF3C5F] text-lg">•</span> Dedicated support for buyers & tenants</li>
            </ul>
          </div>

          {/* Search Form */}
          <div>
            <SearchForm 
              searchParams={searchParams}
              updateSearchParam={updateSearchParam}
              onSearch={handleSearch}
            />
          </div>
        </div>
        
        {/* Animated Stats Bar */}
        <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-12">
          <div className="bg-black/50 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-black/60 transition-all duration-300 transform hover:scale-105">
            <div className="text-2xl mb-1">🏠</div>
            <h3 className="text-xl md:text-2xl font-bold text-white">
              {counts.properties}+
            </h3>
            <p className="text-xs text-gray-300 mt-1">Active listings</p>
          </div>
          
          <div className="bg-black/50 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-black/60 transition-all duration-300 transform hover:scale-105">
            <div className="text-2xl mb-1">👥</div>
            <h3 className="text-xl md:text-2xl font-bold text-white">
              {counts.agents}+
            </h3>
            <p className="text-xs text-gray-300 mt-1">Trusted agents</p>
          </div>
          
          <div className="bg-black/50 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-black/60 transition-all duration-300 transform hover:scale-105">
            <div className="text-2xl mb-1">📍</div>
            <h3 className="text-xl md:text-2xl font-bold text-white">
              {counts.cities}+
            </h3>
            <p className="text-xs text-gray-300 mt-1">Cities covered</p>
          </div>
          
          <div className="bg-black/50 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-black/60 transition-all duration-300 transform hover:scale-105">
            <div className="text-2xl mb-1">⭐</div>
            <h3 className="text-xl md:text-2xl font-bold text-white">
              {counts.rating}/10
            </h3>
            <p className="text-xs text-gray-300 mt-1">Average rating</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
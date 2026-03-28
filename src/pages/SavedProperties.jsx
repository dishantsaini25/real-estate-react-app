import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import PropertyCard from '../components/UI/PropertyCard';
import { properties } from '../data/data';

const SavedProperties = () => {
  const [savedProperties, setSavedProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Load saved properties from localStorage
    const saved = localStorage.getItem('savedProperties');
    if (saved) {
      const savedIds = JSON.parse(saved);
      const savedItems = properties.filter(p => savedIds.includes(p.id));
      setSavedProperties(savedItems);
    }
    setLoading(false);
  }, []);

  const removeSaved = (propertyId) => {
    const saved = localStorage.getItem('savedProperties');
    if (saved) {
      let savedIds = JSON.parse(saved);
      savedIds = savedIds.filter(id => id !== propertyId);
      localStorage.setItem('savedProperties', JSON.stringify(savedIds));
      setSavedProperties(savedProperties.filter(p => p.id !== propertyId));
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[40vh] flex items-center text-white pt-20">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60"></div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Saved Properties</h1>
          <p className="text-lg text-white/90">Your favorite properties waiting for you</p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {savedProperties.length > 0 ? (
            <>
              <div className="flex justify-between items-center mb-6">
                <p className="text-gray-600">You have {savedProperties.length} saved {savedProperties.length === 1 ? 'property' : 'properties'}</p>
                <button 
                  onClick={() => {
                    localStorage.removeItem('savedProperties');
                    setSavedProperties([]);
                  }}
                  className="text-red-500 text-sm hover:underline"
                >
                  Clear all
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {savedProperties.map((property) => (
                  <div key={property.id} className="relative">
                    <PropertyCard property={property} />
                    <button
                      onClick={() => removeSaved(property.id)}
                      className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-red-50 transition group"
                    >
                      <span className="text-red-500 text-xl">❤️</span>
                    </button>
                  </div>
                ))}
              </div>
            </>
          ) : (
            <div className="text-center py-16 bg-white rounded-2xl shadow-md">
              <div className="text-6xl mb-4">❤️</div>
              <h3 className="text-xl font-semibold text-gray-800 mb-2">No saved properties yet</h3>
              <p className="text-gray-500 mb-6">Start exploring and save your favorite properties</p>
              <Link to="/properties" className="inline-block bg-[#FF3C5F] text-white px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition">
                Browse Properties
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
};

export default SavedProperties;
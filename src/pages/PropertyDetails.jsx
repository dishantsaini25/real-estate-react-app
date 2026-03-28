import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { properties } from '../data/data';

const PropertyDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaved, setIsSaved] = useState(false);
  const [activeImage, setActiveImage] = useState(0);

  useEffect(() => {
    // Find property by id
    const found = properties.find(p => p.id === parseInt(id));
    if (found) {
      setProperty(found);
      // Check if saved
      const saved = localStorage.getItem('savedProperties');
      if (saved) {
        const savedIds = JSON.parse(saved);
        setIsSaved(savedIds.includes(found.id));
      }
    }
    setLoading(false);
  }, [id]);

  const toggleSave = () => {
    const saved = localStorage.getItem('savedProperties');
    let savedIds = saved ? JSON.parse(saved) : [];
    
    if (isSaved) {
      savedIds = savedIds.filter(pid => pid !== property.id);
    } else {
      savedIds.push(property.id);
    }
    
    localStorage.setItem('savedProperties', JSON.stringify(savedIds));
    setIsSaved(!isSaved);
  };

  const handleInquiry = () => {
    navigate('/contact', { state: { property: property.title } });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">Loading property details...</div>
      </div>
    );
  }

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Property not found</h2>
          <p className="text-gray-500 mb-4">The property you're looking for doesn't exist.</p>
          <Link to="/properties" className="text-[#FF3C5F] hover:underline">← Back to properties</Link>
        </div>
      </div>
    );
  }

  // Sample images array (using the same image for demo)
  const images = [
    property.image,
    property.image,
    property.image,
    property.image,
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[50vh] flex items-center text-white pt-20">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url(${property.image})` }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-black/50"></div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <Link to="/properties" className="inline-flex items-center gap-2 text-white/80 hover:text-white mb-4 transition">
            ← Back to properties
          </Link>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">{property.title}</h1>
          <p className="text-lg text-white/90">{property.location}</p>
        </div>
      </section>

      <section className="py-12 md:py-16 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              <div className="bg-white rounded-2xl shadow-md overflow-hidden mb-6">
                <img src={images[activeImage]} alt={property.title} className="w-full h-[400px] object-cover" />
                <div className="flex gap-2 p-4 overflow-x-auto">
                  {images.map((img, index) => (
                    <button
                      key={index}
                      onClick={() => setActiveImage(index)}
                      className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition ${
                        activeImage === index ? 'border-[#FF3C5F]' : 'border-gray-200'
                      }`}
                    >
                      <img src={img} alt={`View ${index + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Property Details */}
              <div className="bg-white rounded-2xl shadow-md p-6 mb-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-4">Property Details</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl mb-1">🛏️</div>
                    <p className="font-semibold">{property.beds} Bedrooms</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl mb-1">🛁</div>
                    <p className="font-semibold">{property.baths} Bathrooms</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl mb-1">📏</div>
                    <p className="font-semibold">{property.area} sq.ft</p>
                  </div>
                  <div className="text-center p-3 bg-gray-50 rounded-lg">
                    <div className="text-2xl mb-1">🏷️</div>
                    <p className="font-semibold">{property.type === 'sale' ? 'For Sale' : property.type === 'rent' ? 'For Rent' : 'Commercial'}</p>
                  </div>
                </div>

                <h3 className="font-semibold text-gray-800 mb-2">Description</h3>
                <p className="text-gray-600 mb-4">
                  This beautiful {property.title} is located in the heart of {property.location}. 
                  With {property.beds} bedrooms and {property.baths} bathrooms, this property offers 
                  spacious living with modern amenities. The {property.area} sq.ft area provides ample 
                  space for comfortable living. Perfect for families looking for a dream home or 
                  investors seeking high returns.
                </p>

                <h3 className="font-semibold text-gray-800 mb-2">Amenities</h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2 mb-4">
                  {['Swimming Pool', 'Gym', 'Parking', 'Security', 'Lift', 'Power Backup', 'Club House', 'Kids Play Area', '24/7 Water Supply'].map((amenity, i) => (
                    <div key={i} className="flex items-center gap-2 text-sm text-gray-600">
                      <span className="text-green-500">✓</span> {amenity}
                    </div>
                  ))}
                </div>

                <h3 className="font-semibold text-gray-800 mb-2">Location Highlights</h3>
                <ul className="space-y-2 text-gray-600 mb-4">
                  <li>📍 Close to schools and hospitals</li>
                  <li>📍 Easy access to metro and bus stops</li>
                  <li>📍 Nearby shopping malls and restaurants</li>
                  <li>📍 24/7 security surveillance</li>
                </ul>

                <div className="border-t pt-4 mt-4">
                  <h3 className="font-semibold text-gray-800 mb-2">Contact Agent</h3>
                  <div className="flex gap-3">
                    <button onClick={handleInquiry} className="bg-[#FF3C5F] text-white px-6 py-2 rounded-lg font-semibold hover:bg-opacity-90 transition">
                      Request a Callback
                    </button>
                    <button className="border-2 border-[#FF3C5F] text-[#FF3C5F] px-6 py-2 rounded-lg font-semibold hover:bg-[#FF3C5F] hover:text-white transition">
                      WhatsApp
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div>
              {/* Price Card */}
              <div className="bg-white rounded-2xl shadow-md p-6 mb-6 sticky top-24">
                <div className="text-center mb-4">
                  <span className="text-3xl font-bold text-[#FF3C5F]">{property.price}</span>
                  <p className="text-gray-500 text-sm">{property.note}</p>
                </div>
                <div className="space-y-3 mb-4">
                  <button 
                    onClick={toggleSave}
                    className={`w-full py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
                      isSaved 
                        ? 'bg-red-500 text-white' 
                        : 'border-2 border-[#FF3C5F] text-[#FF3C5F] hover:bg-[#FF3C5F] hover:text-white'
                    }`}
                  >
                    {isSaved ? '❤️ Saved' : '🤍 Save Property'}
                  </button>
                  <button 
                    onClick={handleInquiry}
                    className="w-full bg-[#FF3C5F] text-white py-3 rounded-lg font-semibold hover:bg-opacity-90 transition flex items-center justify-center gap-2"
                  >
                    📞 Schedule a Visit
                  </button>
                </div>
                <div className="border-t pt-4">
                  <p className="text-xs text-gray-500 text-center">
                    *EMI options available. Contact us for loan assistance.
                  </p>
                </div>
              </div>

              {/* Similar Properties */}
              <div className="bg-white rounded-2xl shadow-md p-6">
                <h3 className="font-bold text-gray-800 mb-3">Similar Properties</h3>
                <div className="space-y-3">
                  {properties.filter(p => p.type === property.type && p.id !== property.id).slice(0, 3).map(similar => (
                    <Link key={similar.id} to={`/property/${similar.id}`} className="flex gap-3 p-2 hover:bg-gray-50 rounded-lg transition group">
                      <img src={similar.image} alt={similar.title} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h4 className="font-semibold text-gray-800 text-sm group-hover:text-[#FF3C5F] transition">{similar.title}</h4>
                        <p className="text-gray-500 text-xs">{similar.location}</p>
                        <p className="text-[#FF3C5F] font-bold text-sm">{similar.price}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default PropertyDetails;
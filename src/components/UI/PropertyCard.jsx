import { useNavigate } from 'react-router-dom';
import { FaHeart, FaRegHeart, FaBed, FaBath, FaRulerCombined } from 'react-icons/fa';
import { useState, useEffect } from 'react';

const PropertyCard = ({ property }) => {
  const navigate = useNavigate();
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem('savedProperties');
    if (saved) {
      const savedIds = JSON.parse(saved);
      setIsSaved(savedIds.includes(property.id));
    }
  }, [property.id]);

  const toggleSave = (e) => {
    e.stopPropagation();
    const saved = localStorage.getItem('savedProperties');
    let savedIds = saved ? JSON.parse(saved) : [];
    if (isSaved) {
      savedIds = savedIds.filter(id => id !== property.id);
    } else {
      savedIds.push(property.id);
    }
    localStorage.setItem('savedProperties', JSON.stringify(savedIds));
    setIsSaved(!isSaved);
  };

  return (
    <div 
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group cursor-pointer"
      onClick={() => navigate(`/property/${property.id}`)}
    >
      <div className="relative overflow-hidden">
        <img 
          src={property.image} 
          alt={property.title} 
          className="w-full h-[210px] md:h-[230px] object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <span className={`absolute top-3 left-3 px-2 py-1 rounded-full text-xs font-semibold text-white ${
          property.type === 'sale' ? 'bg-blue-600' : property.type === 'rent' ? 'bg-green-500' : 'bg-purple-600'
        }`}>
          {property.type === 'sale' ? 'For Sale' : property.type === 'rent' ? 'For Rent' : 'Commercial'}
        </span>
        {property.featured && (
          <span className="absolute top-3 right-12 px-2 py-1 rounded-full text-xs font-semibold text-white bg-[#FF3C5F]">
            Featured
          </span>
        )}
        <button 
          onClick={toggleSave}
          className="absolute bottom-3 right-3 bg-white rounded-full p-2 shadow-md hover:scale-110 transition"
        >
          {isSaved ? <FaHeart className="text-red-500" /> : <FaRegHeart className="text-gray-500" />}
        </button>
      </div>
      <div className="p-4">
        <h5 className="font-semibold text-lg mb-1 group-hover:text-[#FF3C5F] transition">{property.title}</h5>
        <p className="text-gray-500 text-sm mb-2">{property.location}</p>
        <ul className="flex flex-wrap gap-4 text-xs text-gray-500 my-2">
          {property.beds > 0 && <li className="flex items-center gap-1"><FaBed className="text-[#FF3C5F]" /> {property.beds} Beds</li>}
          {property.baths > 0 && <li className="flex items-center gap-1"><FaBath className="text-[#FF3C5F]" /> {property.baths} Baths</li>}
          <li className="flex items-center gap-1"><FaRulerCombined className="text-[#FF3C5F]" /> {property.area} sq.ft</li>
        </ul>
        <div className="flex justify-between items-center mt-3">
          <div>
            <span className="text-[#FF3C5F] font-bold text-lg">{property.price}</span>
            <small className="block text-gray-500 text-xs">{property.note}</small>
          </div>
          <button className="border-2 border-[#FF3C5F] text-[#FF3C5F] px-3 py-1 rounded-full text-sm font-medium hover:bg-[#FF3C5F] hover:text-white transition">
            View details
          </button>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
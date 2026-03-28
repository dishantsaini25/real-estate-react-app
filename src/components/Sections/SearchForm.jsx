import { useState } from 'react';

const SearchForm = ({ searchParams, updateSearchParam, onSearch }) => {
  const [localSearchType, setLocalSearchType] = useState(searchParams.listingType);

  const handleTypeChange = (type) => {
    setLocalSearchType(type);
    updateSearchParam('listingType', type);
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-2xl transform transition-all duration-300 hover:shadow-3xl">
      <div className="flex gap-2 mb-4 bg-gray-100 p-1 rounded-full">
        <button
          onClick={() => handleTypeChange('sale')}
          className={`flex-1 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            localSearchType === 'sale' 
              ? 'bg-[#FF3C5F] text-white shadow-md' 
              : 'text-gray-700 hover:bg-gray-200'
          }`}
        >
          🔑 For Sale
        </button>
        <button
          onClick={() => handleTypeChange('rent')}
          className={`flex-1 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
            localSearchType === 'rent' 
              ? 'bg-[#FF3C5F] text-white shadow-md' 
              : 'text-gray-700 hover:bg-gray-200'
          }`}
        >
          📍 For Rent
        </button>
      </div>

      <form onSubmit={onSearch}>
        {/* Keyword Search */}
        <div className="mb-4">
          <label className="text-xs font-semibold text-gray-700 block mb-1 flex items-center gap-1">
            <span>🔍</span> Keyword / Location
          </label>
          <input 
            type="text" 
            value={searchParams.keyword}
            onChange={(e) => updateSearchParam('keyword', e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-xl text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF3C5F] focus:border-transparent transition-all bg-white placeholder-gray-400"
            placeholder="Search by city, locality, project or landmark..."
          />
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Property Type */}
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">🏠 Property Type</label>
            <select 
              value={searchParams.propertyType}
              onChange={(e) => updateSearchParam('propertyType', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF3C5F] focus:border-transparent bg-white"
            >
              <option value="any">Any type</option>
              <option value="apartment">Apartment</option>
              <option value="villa">Villa</option>
              <option value="house">Independent House</option>
              <option value="plot">Plot / Land</option>
              <option value="commercial">Commercial</option>
            </select>
          </div>

          {/* Location */}
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">📍 City</label>
            <select 
              value={searchParams.location}
              onChange={(e) => updateSearchParam('location', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF3C5F] focus:border-transparent bg-white"
            >
              <option value="any">Any city</option>
              <option value="jaipur">Jaipur</option>
              <option value="delhi">Delhi NCR</option>
              <option value="mumbai">Mumbai</option>
              <option value="bangalore">Bangalore</option>
              <option value="hyderabad">Hyderabad</option>
              <option value="pune">Pune</option>
              <option value="chennai">Chennai</option>
              <option value="kolkata">Kolkata</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-3">
          {/* Min Budget */}
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">💰 Min Budget</label>
            <select 
              value={searchParams.minBudget}
              onChange={(e) => updateSearchParam('minBudget', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF3C5F] focus:border-transparent bg-white"
            >
              <option value="any">Any</option>
              <option value="10">₹ 10 Lakh</option>
              <option value="25">₹ 25 Lakh</option>
              <option value="50">₹ 50 Lakh</option>
              <option value="100">₹ 1 Crore</option>
              <option value="200">₹ 2 Crore</option>
              <option value="500">₹ 5 Crore</option>
            </select>
          </div>

          {/* Max Budget */}
          <div>
            <label className="text-xs font-semibold text-gray-700 block mb-1">💎 Max Budget</label>
            <select 
              value={searchParams.maxBudget}
              onChange={(e) => updateSearchParam('maxBudget', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg text-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF3C5F] focus:border-transparent bg-white"
            >
              <option value="any">Any</option>
              <option value="50">₹ 50 Lakh</option>
              <option value="100">₹ 1 Crore</option>
              <option value="200">₹ 2 Crore</option>
              <option value="500">₹ 5 Crore</option>
              <option value="1000">₹ 10 Crore+</option>
            </select>
          </div>
        </div>

        {/* Additional Options */}
        <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
          <label className="flex items-center gap-2 text-sm cursor-pointer">
            <input 
              type="checkbox" 
              checked={searchParams.readyToMove}
              onChange={(e) => updateSearchParam('readyToMove', e.target.checked)}
              className="w-4 h-4 rounded text-[#FF3C5F] focus:ring-[#FF3C5F] border-gray-300"
            />
            <span className="text-gray-700">🏠 Ready to move only</span>
          </label>
          
          <button 
            type="button" 
            onClick={() => {
              updateSearchParam('keyword', '');
              updateSearchParam('propertyType', 'any');
              updateSearchParam('location', 'any');
              updateSearchParam('minBudget', 'any');
              updateSearchParam('maxBudget', 'any');
              updateSearchParam('readyToMove', false);
            }}
            className="text-[#FF3C5F] text-sm hover:underline flex items-center gap-1"
          >
            🔄 Reset filters
          </button>
        </div>

        {/* Search Button */}
        <button 
          type="submit" 
          className="w-full bg-[#FF3C5F] text-white py-3 rounded-xl font-semibold hover:bg-opacity-90 transition-all duration-300 flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
        >
          <span>🔍</span> Search Properties
          <span>→</span>
        </button>

        {/* Quick Stats */}
        <div className="mt-4 text-center text-xs text-gray-500">
          <span>✨ 4500+ active listings • Updated daily</span>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;
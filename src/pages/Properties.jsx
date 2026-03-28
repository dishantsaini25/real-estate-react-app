import { useState } from 'react';
import PropertyCard from '../components/UI/PropertyCard';
import { properties } from '../data/data';

const Properties = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [sortBy, setSortBy] = useState('newest');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 9; // Show 9 properties per page
  const [filters, setFilters] = useState({
    propertyType: { apartment: true, villa: true, plot: true, commercial: true },
    listingType: { sale: true, rent: true, commercial: true },
    city: 'all',
    minPrice: 'any',
    maxPrice: 'any',
    bedrooms: 'any',
    readyToMove: false,
    furnished: false,
  });

  const cities = ['All cities', 'Jaipur', 'Delhi NCR', 'Mumbai', 'Bangalore', 'Hyderabad', 'Pune', 'Kolkata'];
  const priceRanges = ['Any', 'Below 50 Lakh', '50 Lakh - 1 Cr', '1 Cr - 2 Cr', '2 Cr - 5 Cr', 'Above 5 Cr'];
  const bedroomOptions = ['Any', '1 BHK', '2 BHK', '3 BHK', '4+ BHK'];

  // Get price in numeric value for filtering
  const getNumericPrice = (priceStr) => {
    const match = priceStr.match(/(\d+(?:\.\d+)?)/);
    if (!match) return 0;
    let num = parseFloat(match[1]);
    if (priceStr.includes('Cr')) num *= 100;
    if (priceStr.includes('K')) num /= 100;
    return num;
  };

  // Filter properties
  const filteredProperties = properties.filter(property => {
    // Filter by listing type
    if (!filters.listingType[property.type]) return false;
    
    // Filter by property type
    const propertyTypeMap = {
      'Luxury 3BHK Apartment': 'apartment',
      'Premium 4BHK Villa': 'villa',
      'Compact Studio': 'apartment',
      'Luxury Penthouse': 'apartment',
      'Office Space': 'commercial',
      'Residential Plot': 'plot',
      '2BHK Family Home': 'apartment',
      'Independent House': 'villa',
      'Commercial Shop': 'commercial',
      'Farmhouse': 'villa',
      'Serviced Apartment': 'apartment',
      'Row House': 'villa',
    };
    
    const propType = propertyTypeMap[property.title.split(' ').slice(0, -1).join(' ')] || 
                      (property.title.includes('Villa') ? 'villa' :
                       property.title.includes('Plot') ? 'plot' :
                       property.title.includes('Office') || property.title.includes('Commercial') || property.title.includes('Shop') ? 'commercial' : 'apartment');
    
    if (!filters.propertyType[propType]) return false;
    
    // Filter by city
    if (filters.city !== 'all') {
      const cityMap = {
        'Jaipur': ['Vaishali Nagar, Jaipur', 'Ajmer Road, Jaipur'],
        'Delhi NCR': ['Golf Course Road, Gurgaon', 'Cyber City, Gurgaon', 'DLF Phase 5, Gurgaon', 'Connaught Place, Delhi'],
        'Mumbai': ['Andheri West, Mumbai', 'Lower Parel, Mumbai', 'Powai, Mumbai'],
        'Bangalore': ['HSR Layout, Bangalore', 'Koramangala, Bangalore', 'Indiranagar, Bangalore'],
        'Hyderabad': ['Banjara Hills, Hyderabad', 'Jubilee Hills, Hyderabad'],
        'Pune': ['Pimple Saudagar, Pune'],
        'Kolkata': ['Salt Lake City, Kolkata']
      };
      if (!cityMap[filters.city]?.some(c => property.location.includes(c))) return false;
    }
    
    // Filter by price
    if (filters.minPrice !== 'any' || filters.maxPrice !== 'any') {
      const priceNum = getNumericPrice(property.price);
      const minMap = { 'Below 50 Lakh': 0, '50 Lakh - 1 Cr': 50, '1 Cr - 2 Cr': 100, '2 Cr - 5 Cr': 200, 'Above 5 Cr': 500 };
      const maxMap = { 'Below 50 Lakh': 50, '50 Lakh - 1 Cr': 100, '1 Cr - 2 Cr': 200, '2 Cr - 5 Cr': 500, 'Above 5 Cr': 1000 };
      
      if (filters.minPrice !== 'any' && priceNum < minMap[filters.minPrice]) return false;
      if (filters.maxPrice !== 'any' && priceNum > maxMap[filters.maxPrice]) return false;
    }
    
    // Filter by bedrooms
    if (filters.bedrooms !== 'any') {
      const bedNum = parseInt(filters.bedrooms);
      if (bedNum === 4 && property.beds < 4) return false;
      if (bedNum < 4 && property.beds !== bedNum) return false;
    }
    
    // Filter by ready to move
    if (filters.readyToMove && property.readyToMove === false) return false;
    
    return true;
  });

  // Sort properties
  const sortedProperties = [...filteredProperties].sort((a, b) => {
    if (sortBy === 'price-low') {
      return getNumericPrice(a.price) - getNumericPrice(b.price);
    }
    if (sortBy === 'price-high') {
      return getNumericPrice(b.price) - getNumericPrice(a.price);
    }
    return b.id - a.id;
  });

  // Pagination logic
  const totalPages = Math.ceil(sortedProperties.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentProperties = sortedProperties.slice(startIndex, endIndex);

  // Handle page change
  const goToPage = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goToPreviousPage = () => {
    if (currentPage > 1) {
      setCurrentPage(currentPage - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const goToNextPage = () => {
    if (currentPage < totalPages) {
      setCurrentPage(currentPage + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  // Handle filter changes
  const handlePropertyTypeChange = (type) => {
    setFilters(prev => ({
      ...prev,
      propertyType: { ...prev.propertyType, [type]: !prev.propertyType[type] }
    }));
    setCurrentPage(1); // Reset to first page when filter changes
  };

  const handleListingTypeChange = (type) => {
    setFilters(prev => ({
      ...prev,
      listingType: { ...prev.listingType, [type]: !prev.listingType[type] }
    }));
    setCurrentPage(1);
  };

  const resetFilters = () => {
    setFilters({
      propertyType: { apartment: true, villa: true, plot: true, commercial: true },
      listingType: { sale: true, rent: true, commercial: true },
      city: 'all',
      minPrice: 'any',
      maxPrice: 'any',
      bedrooms: 'any',
      readyToMove: false,
      furnished: false,
    });
    setCurrentPage(1);
  };

  // Generate page numbers to display
  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;
    
    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= 4; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
        pages.push('...');
        pages.push(totalPages);
      }
    }
    return pages;
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-[260px] md:min-h-[320px] flex items-center text-white pt-24">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg')" }}></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/65 to-black/35"></div>
        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-2">All properties</h1>
          <p className="text-sm md:text-base opacity-90">Explore verified homes, rentals and commercial spaces across major cities.</p>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Desktop Filter Sidebar */}
            <aside className="hidden lg:block">
              <div className="bg-white rounded-xl p-5 shadow-md sticky top-24">
                <h5 className="font-bold text-lg mb-4">Filter by</h5>
                
                {/* Property Type */}
                <div className="mb-6">
                  <h6 className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-semibold">Property type</h6>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" checked={filters.propertyType.apartment} onChange={() => handlePropertyTypeChange('apartment')} className="rounded text-[#FF3C5F]" /> Apartments
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" checked={filters.propertyType.villa} onChange={() => handlePropertyTypeChange('villa')} className="rounded text-[#FF3C5F]" /> Villas / Houses
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" checked={filters.propertyType.plot} onChange={() => handlePropertyTypeChange('plot')} className="rounded text-[#FF3C5F]" /> Plots / Land
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" checked={filters.propertyType.commercial} onChange={() => handlePropertyTypeChange('commercial')} className="rounded text-[#FF3C5F]" /> Commercial
                    </label>
                  </div>
                </div>

                {/* Listing Type */}
                <div className="mb-6">
                  <h6 className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-semibold">Listing type</h6>
                  <div className="space-y-2">
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" checked={filters.listingType.sale} onChange={() => handleListingTypeChange('sale')} className="rounded text-[#FF3C5F]" /> For Sale
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" checked={filters.listingType.rent} onChange={() => handleListingTypeChange('rent')} className="rounded text-[#FF3C5F]" /> For Rent
                    </label>
                    <label className="flex items-center gap-2 text-sm cursor-pointer">
                      <input type="checkbox" checked={filters.listingType.commercial} onChange={() => handleListingTypeChange('commercial')} className="rounded text-[#FF3C5F]" /> Commercial
                    </label>
                  </div>
                </div>

                {/* City */}
                <div className="mb-6">
                  <h6 className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-semibold">City</h6>
                  <select 
                    value={filters.city} 
                    onChange={(e) => { setFilters(prev => ({ ...prev, city: e.target.value })); setCurrentPage(1); }}
                    className="w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FF3C5F]"
                  >
                    {cities.map(c => <option key={c} value={c === 'All cities' ? 'all' : c}>{c}</option>)}
                  </select>
                </div>

                {/* Price Range */}
                <div className="mb-6">
                  <h6 className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-semibold">Price Range</h6>
                  <div className="grid grid-cols-2 gap-2">
                    <select 
                      value={filters.minPrice} 
                      onChange={(e) => { setFilters(prev => ({ ...prev, minPrice: e.target.value })); setCurrentPage(1); }}
                      className="px-2 py-1 border rounded-lg text-sm"
                    >
                      {priceRanges.map(p => <option key={`min-${p}`} value={p === 'Any' ? 'any' : p}>Min: {p}</option>)}
                    </select>
                    <select 
                      value={filters.maxPrice} 
                      onChange={(e) => { setFilters(prev => ({ ...prev, maxPrice: e.target.value })); setCurrentPage(1); }}
                      className="px-2 py-1 border rounded-lg text-sm"
                    >
                      {priceRanges.map(p => <option key={`max-${p}`} value={p === 'Any' ? 'any' : p}>Max: {p}</option>)}
                    </select>
                  </div>
                </div>

                {/* Bedrooms */}
                <div className="mb-6">
                  <h6 className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-semibold">Bedrooms</h6>
                  <div className="flex flex-wrap gap-2">
                    {bedroomOptions.map(bed => (
                      <button
                        key={bed}
                        onClick={() => { setFilters(prev => ({ ...prev, bedrooms: prev.bedrooms === bed ? 'any' : bed })); setCurrentPage(1); }}
                        className={`px-3 py-1 rounded-full text-sm transition ${
                          filters.bedrooms === bed ? 'bg-[#FF3C5F] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                        }`}
                      >
                        {bed}
                      </button>
                    ))}
                  </div>
                </div>

                {/* More Options */}
                <div className="mb-6">
                  <h6 className="text-xs uppercase tracking-wider text-gray-500 mb-2 font-semibold">More</h6>
                  <label className="flex items-center gap-2 text-sm mb-2 cursor-pointer">
                    <input type="checkbox" checked={filters.readyToMove} onChange={() => { setFilters(prev => ({ ...prev, readyToMove: !prev.readyToMove })); setCurrentPage(1); }} className="rounded text-[#FF3C5F]" /> Ready to move
                  </label>
                  <label className="flex items-center gap-2 text-sm cursor-pointer">
                    <input type="checkbox" checked={filters.furnished} onChange={() => { setFilters(prev => ({ ...prev, furnished: !prev.furnished })); setCurrentPage(1); }} className="rounded text-[#FF3C5F]" /> Fully furnished
                  </label>
                </div>

                <button onClick={resetFilters} className="w-full border border-gray-300 text-gray-600 py-2 rounded-full text-sm hover:bg-gray-50 transition">
                  Reset all filters
                </button>
              </div>
            </aside>

            {/* Property List */}
            <div className="lg:col-span-3">
              <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 mb-6">
                <div>
                  <h5 className="font-semibold text-lg mb-1">Properties in India</h5>
                  <p className="text-sm text-gray-500">
                    Showing {startIndex + 1}-{Math.min(endIndex, sortedProperties.length)} of {sortedProperties.length} properties
                  </p>
                </div>
                <div className="flex items-center gap-3">
                  <button onClick={() => setIsFilterOpen(true)} className="lg:hidden flex items-center gap-2 px-4 py-2 border rounded-lg text-sm hover:bg-gray-50">
                    🔍 Filters
                  </button>
                  <select 
                    value={sortBy} 
                    onChange={(e) => setSortBy(e.target.value)} 
                    className="px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#FF3C5F]"
                  >
                    <option value="newest">Newest first</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                  </select>
                </div>
              </div>

              {/* Properties Grid */}
              <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-6">
                {currentProperties.map(property => (
                  <PropertyCard key={property.id} property={property} />
                ))}
              </div>

              {/* No Results */}
              {sortedProperties.length === 0 && (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No properties found matching your filters.</p>
                  <button onClick={resetFilters} className="bg-[#FF3C5F] text-white px-6 py-2 rounded-full mt-4 hover:bg-opacity-90 transition">
                    Reset Filters
                  </button>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-10 flex justify-center">
                  <nav className="flex items-center gap-2">
                    {/* Previous Button */}
                    <button
                      onClick={goToPreviousPage}
                      disabled={currentPage === 1}
                      className={`px-3 py-2 rounded-lg border transition ${
                        currentPage === 1 
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200' 
                          : 'bg-white text-gray-700 hover:bg-[#FF3C5F] hover:text-white hover:border-[#FF3C5F] border-gray-300'
                      }`}
                    >
                      ← Previous
                    </button>

                    {/* Page Numbers */}
                    {getPageNumbers().map((page, index) => (
                      <button
                        key={index}
                        onClick={() => typeof page === 'number' && goToPage(page)}
                        disabled={page === '...'}
                        className={`px-3 py-2 rounded-lg transition ${
                          page === currentPage
                            ? 'bg-[#FF3C5F] text-white'
                            : page === '...'
                            ? 'bg-transparent text-gray-500 cursor-default'
                            : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                        }`}
                      >
                        {page}
                      </button>
                    ))}

                    {/* Next Button */}
                    <button
                      onClick={goToNextPage}
                      disabled={currentPage === totalPages}
                      className={`px-3 py-2 rounded-lg border transition ${
                        currentPage === totalPages 
                          ? 'bg-gray-100 text-gray-400 cursor-not-allowed border-gray-200' 
                          : 'bg-white text-gray-700 hover:bg-[#FF3C5F] hover:text-white hover:border-[#FF3C5F] border-gray-300'
                      }`}
                    >
                      Next →
                    </button>
                  </nav>
                </div>
              )}

              {/* Page Info */}
              {totalPages > 1 && (
                <div className="text-center mt-4">
                  <p className="text-sm text-gray-500">
                    Page {currentPage} of {totalPages}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Mobile Filter Offcanvas */}
      {isFilterOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/50" onClick={() => setIsFilterOpen(false)}></div>
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-xl overflow-y-auto p-5">
            <div className="flex justify-between items-center mb-5">
              <h5 className="font-bold text-lg">Filters</h5>
              <button onClick={() => setIsFilterOpen(false)} className="text-2xl hover:text-gray-600">✕</button>
            </div>
            
            {/* Property Type */}
            <div className="mb-6">
              <h6 className="text-xs uppercase tracking-wider text-gray-500 mb-2">Property type</h6>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="rounded text-[#FF3C5F]" defaultChecked /> Apartments</label>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="rounded text-[#FF3C5F]" /> Villas / Houses</label>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="rounded text-[#FF3C5F]" /> Plots / Land</label>
                <label className="flex items-center gap-2 text-sm"><input type="checkbox" className="rounded text-[#FF3C5F]" /> Commercial</label>
              </div>
            </div>

            <button onClick={() => setIsFilterOpen(false)} className="w-full bg-[#FF3C5F] text-white py-2 rounded-full mb-2">
              Apply Filters
            </button>
            <button onClick={() => { resetFilters(); setIsFilterOpen(false); }} className="w-full border border-gray-300 text-gray-600 py-2 rounded-full">
              Reset all
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default Properties;
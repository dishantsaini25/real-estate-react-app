import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSection from '../components/Sections/HeroSection';
import PropertyCard from '../components/UI/PropertyCard';
import AgentCard from '../components/UI/AgentCard';
import BlogCard from '../components/UI/BlogCard';
import { properties, agents, blogs } from '../data/data';

// Original image links from your HTML file
const locationImages = {
  jaipur: 'https://media.istockphoto.com/id/1467992699/photo/aerial-drone-still-shot-showing-busy-sohna-elevated-highway-toll-road-with-traffic-stuck-at.jpg?s=1024x1024&w=is&k=20&c=44Nkkc_SuNelnnFoNn8DsA4rzaqOPDjtblzqRmFcTkY=',
  delhi: 'https://images.pexels.com/photos/6664212/pexels-photo-6664212.jpeg?auto=compress&cs=tinysrgb&w=1200',
  mumbai: 'https://images.pexels.com/photos/313782/pexels-photo-313782.jpeg?auto=compress&cs=tinysrgb&w=1200',
  bangalore: 'https://media.istockphoto.com/id/2183842277/photo/aerial-drone-shot-of-delhi-cityscape-with-small-shopping-centers-malls-offices-houses-to.jpg?s=1024x1024&w=is&k=20&c=AD5MkSPLuxrFNw21f-dFpXRM6v0qdLQT2LpcGrdRc-s='
};

const locationsData = [
  { name: 'Jaipur', properties: 320, image: locationImages.jaipur },
  { name: 'Delhi NCR', properties: 540, image: locationImages.delhi },
  { name: 'Mumbai', properties: 410, image: locationImages.mumbai },
  { name: 'Bangalore', properties: 280, image: locationImages.bangalore }
];

const whyChooseData = [
  { num: '01', title: 'Genuine, filtered inventory', desc: 'We focus on verified owners, reputed builders and projects with clear information, not mass spam listings.', icon: '🏠' },
  { num: '02', title: 'Local advice you can use', desc: 'Our partners know which pockets are actually livable, where rentals move fast and what price is realistic.', icon: '📍' },
  { num: '03', title: 'Help beyond site visits', desc: 'We assist with shortlisting, comparisons, negotiations and connect you to legal and loan support when needed.', icon: '🤝' }
];

// Featured Agents (only first 3)
const featuredAgents = agents.slice(0, 3);

const Home = () => {
  const [selectedAgent, setSelectedAgent] = useState(null);

  // Scroll to top function
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll to top when component mounts (for direct navigation)
  useEffect(() => {
    scrollToTop();
  }, []);

  return (
    <>
      <HeroSection />

      {/* Popular Locations */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Popular locations</h2>
            <p className="text-gray-600 text-sm md:text-base">Explore top areas with maximum property demand and growth.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {locationsData.map((location, index) => (
              <div key={index} className="relative rounded-xl overflow-hidden cursor-pointer group">
                <img 
                  src={location.image} 
                  alt={location.name} 
                  className="w-full h-[180px] object-cover transition-transform duration-500 group-hover:scale-110" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-4 text-white">
                  <h5 className="font-semibold text-lg">{location.name}</h5>
                  <span className="text-xs">{location.properties} properties</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Properties */}
      <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Featured properties</h2>
            <p className="text-gray-600 text-sm md:text-base">Handpicked homes and investments with great value.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {properties.slice(0, 6).map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link 
              to="/properties" 
              onClick={scrollToTop}
              className="inline-block bg-[#FF3C5F] text-white px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition shadow-md hover:shadow-lg"
            >
              View all properties →
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 bg-[#FF3C5F]/10 text-[#FF3C5F] rounded-full text-xs font-semibold mb-3">Designed for serious buyers</span>
            <h2 className="text-2xl md:text-3xl font-bold mb-2">Why choose <span className="text-[#FF3C5F]">Dream Estate</span></h2>
            <p className="text-gray-600">We focus on fewer, better options and give you clear guidance at every step of your property journey.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {whyChooseData.map((feature, index) => (
              <div key={index} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:border-[#FF3C5F]/30">
                <div className="text-3xl mb-3">{feature.icon}</div>
                <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-[#FF3C5F]/10 text-[#FF3C5F] text-lg font-bold mb-3">{feature.num}</div>
                <h5 className="font-semibold text-lg mb-2 group-hover:text-[#FF3C5F] transition">{feature.title}</h5>
                <p className="text-gray-600 text-sm">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Agents - Only 3 with Modal */}
      <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Featured agents</h2>
            <p className="text-gray-600 text-sm md:text-base">Get guidance from top-rated real estate professionals.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featuredAgents.map((agent) => (
              <div key={agent.id} onClick={() => setSelectedAgent(agent)} className="cursor-pointer">
                <AgentCard agent={agent} />
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link 
              to="/agents" 
              onClick={scrollToTop}
              className="inline-block border-2 border-[#FF3C5F] text-[#FF3C5F] px-6 py-3 rounded-full font-semibold hover:bg-[#FF3C5F] hover:text-white transition"
            >
              View all agents →
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Preview */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 md:mb-12">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">From the blog</h2>
            <p className="text-gray-600 text-sm md:text-base">Guides, market insights and tips for buyers & sellers.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {blogs.slice(0, 3).map((blog) => (
              <BlogCard key={blog.id} blog={blog} />
            ))}
          </div>
          <div className="text-center mt-8">
            <Link 
              to="/blog" 
              onClick={scrollToTop}
              className="inline-block border-2 border-gray-300 text-gray-700 px-6 py-3 rounded-full font-semibold hover:bg-gray-800 hover:text-white hover:border-gray-800 transition"
            >
              Read more articles →
            </Link>
          </div>
        </div>
      </section>

      {/* Contact Strip */}
      <section className="bg-gradient-to-r from-[#FF3C5F] to-[#FF6B8A] text-white py-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h4 className="text-xl md:text-2xl font-bold mb-1">Need help finding the right property?</h4>
            <p className="text-sm opacity-90">Talk to our expert team for personalised property recommendations.</p>
          </div>
          <div className="flex gap-3">
            <Link 
              to="/contact" 
              onClick={scrollToTop}
              className="bg-white text-[#FF3C5F] px-6 py-2.5 rounded-full font-semibold hover:bg-gray-100 transition shadow-md"
            >
              Request a callback
            </Link>
            <a href="tel:+919999999999" className="border-2 border-white text-white px-6 py-2.5 rounded-full font-semibold hover:bg-white hover:text-[#FF3C5F] transition">
              Call now
            </a>
          </div>
        </div>
      </section>

      {/* Agent Modal */}
      {selectedAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm" onClick={() => setSelectedAgent(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header with Image */}
            <div className="relative h-56 md:h-72 bg-gradient-to-r from-gray-800 to-gray-900">
              <div className="absolute inset-0 flex items-center justify-center">
                <img 
                  src={selectedAgent.image} 
                  alt={selectedAgent.name} 
                  className="w-40 h-40 md:w-48 md:h-48 rounded-full object-cover border-4 border-white shadow-xl" 
                />
              </div>
              <button 
                onClick={() => setSelectedAgent(null)}
                className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full text-white hover:bg-black/70 transition flex items-center justify-center text-xl"
              >
                ✕
              </button>
            </div>
            
            {/* Modal Body */}
            <div className="p-6 pt-20 md:pt-24">
              <div className="text-center mb-6">
                <h3 className="text-2xl md:text-3xl font-bold text-gray-900">{selectedAgent.name}</h3>
                <p className="text-[#FF3C5F] font-medium mt-1">{selectedAgent.role}</p>
                <div className="flex items-center justify-center gap-2 mt-2">
                  <span className="text-yellow-500 text-lg">★</span>
                  <span className="font-semibold">{selectedAgent.rating}</span>
                  <span className="text-gray-400">/5</span>
                  <span className="text-gray-300 mx-1">•</span>
                  <span className="text-gray-600">{selectedAgent.deals}+ deals closed</span>
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4 mb-6">
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">📞</span>
                    <div>
                      <p className="text-gray-500 text-xs">Phone</p>
                      <a href={`tel:+919999999999`} className="text-gray-800 font-medium hover:text-[#FF3C5F] transition">
                        +91 99999 99999
                      </a>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">✉️</span>
                    <div>
                      <p className="text-gray-500 text-xs">Email</p>
                      <a href={`mailto:${selectedAgent.name.toLowerCase().replace(/ /g, '.')}@dreamestate.com`} className="text-gray-800 font-medium hover:text-[#FF3C5F] transition text-sm break-all">
                        {selectedAgent.name.toLowerCase().replace(/ /g, '.')}@dreamestate.com
                      </a>
                    </div>
                  </div>
                </div>
                <div className="bg-gray-50 rounded-xl p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="text-2xl">📍</span>
                    <div>
                      <p className="text-gray-500 text-xs">Location</p>
                      <p className="text-gray-800 font-medium">{selectedAgent.role.split('-')[1] || 'Jaipur, India'}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">⭐</span>
                    <div>
                      <p className="text-gray-500 text-xs">Experience</p>
                      <p className="text-gray-800 font-medium">{selectedAgent.experience || '8+ years'} in real estate</p>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="bg-[#FF3C5F]/5 rounded-xl p-4 mb-6">
                <p className="text-gray-700 text-sm leading-relaxed text-center">
                  Specializes in helping clients find their dream homes with personalized service and expert market knowledge. 
                  {selectedAgent.name} has successfully helped {selectedAgent.deals}+ families find their perfect property.
                </p>
              </div>
              
              <div className="flex gap-3">
                <a 
                  href={`tel:+919999999999`}
                  className="flex-1 bg-[#FF3C5F] text-white py-3 rounded-xl font-semibold text-center hover:bg-opacity-90 transition flex items-center justify-center gap-2"
                >
                  📞 Call Now
                </a>
                <a 
                  href={`mailto:${selectedAgent.name.toLowerCase().replace(/ /g, '.')}@dreamestate.com`}
                  className="flex-1 border-2 border-[#FF3C5F] text-[#FF3C5F] py-3 rounded-xl font-semibold text-center hover:bg-[#FF3C5F] hover:text-white transition flex items-center justify-center gap-2"
                >
                  ✉️ Email
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Home;
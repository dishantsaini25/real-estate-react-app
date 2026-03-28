import { useState } from 'react';
import AgentCard from '../components/UI/AgentCard';
import { agents } from '../data/data';

const Agents = () => {
  const [selectedAgent, setSelectedAgent] = useState(null);

  return (
    <>
      {/* Hero Section with Team Image */}
      <section className="relative w-full min-h-[70vh] flex items-center text-center overflow-hidden">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ 
            backgroundImage: "url('https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg?auto=compress&cs=tinysrgb&w=1600')",
            backgroundPosition: "center 30%"
          }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-black/60"></div>
        </div>
        
        {/* Content */}
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <h1 className="text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 animate-fade-in-up">
            Meet Our Expert Agents
          </h1>
          <p className="text-base md:text-lg lg:text-xl text-white/90 max-w-2xl mx-auto animate-fade-in-up delay-100">
            Our experienced real estate professionals are here to help you find your dream home with confidence and ease.
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6 animate-fade-in-up delay-200">
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm">
              🏆 1000+ Happy Clients
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm">
              ⭐ 4.9 Average Rating
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white text-sm">
              📍 15+ Cities Covered
            </div>
          </div>
        </div>
      </section>

      {/* Agents Grid Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 bg-[#FF3C5F]/10 text-[#FF3C5F] rounded-full text-xs font-semibold mb-3">Our Team</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-3">
              Dedicated <span className="text-[#FF3C5F]">Real Estate Professionals</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Each agent brings strong market expertise, professional integrity, and personalized service to every client interaction.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {agents.map((agent) => (
              <div key={agent.id} onClick={() => setSelectedAgent(agent)} className="cursor-pointer">
                <AgentCard agent={agent} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Agents Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
              Why Choose <span className="text-[#FF3C5F]">Our Agents</span>
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Experience the difference of working with dedicated real estate professionals
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: '🏆', title: 'Proven Track Record', desc: '1000+ successful deals closed with 98% client satisfaction' },
              { icon: '📍', title: 'Local Market Experts', desc: 'In-depth knowledge of micro-markets and neighborhood trends' },
              { icon: '🤝', title: 'End-to-End Support', desc: 'From search to registry, we handle everything for you' },
              { icon: '⚡', title: 'Quick Response', desc: '24/7 availability and prompt communication' }
            ].map((item, index) => (
              <div key={index} className="text-center p-6 rounded-xl hover:shadow-lg transition-all duration-300 group">
                <div className="text-4xl mb-3 group-hover:scale-110 transition-transform">{item.icon}</div>
                <h5 className="font-bold text-gray-800 mb-2 group-hover:text-[#FF3C5F] transition">{item.title}</h5>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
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

export default Agents;
import { useState } from 'react';
import { aboutImage, man1, man2, man4, man5 } from '../data/data';

const About = () => {
  const [activeReview, setActiveReview] = useState(0);

  const teamMembers = [
    { name: 'Alok Sharma', role: 'Financial Advisor', image: man1 },
    { name: 'Yash Mishra', role: 'Accountant', image: man2 },
    { name: 'Lokendra Singh', role: 'Founder & CEO', image: man5 },
    { name: 'Dishant Saini', role: 'Team Leader', image: man4 },
  ];

  // Updated Client Reviews with more variety
  const reviews = [
    {
      id: 1,
      name: 'Rahul Mehta',
      location: 'Mumbai',
      rating: 5,
      quote: 'Dream Estate helped me find my dream apartment in Andheri West. The team was professional and guided me through every step. Highly recommended!',
      image: 'https://randomuser.me/api/portraits/men/32.jpg',
      role: 'IT Professional'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      location: 'Delhi NCR',
      rating: 5,
      quote: 'Excellent service! They understood my requirements perfectly and found a great property within my budget. The negotiation support was invaluable.',
      image: 'https://randomuser.me/api/portraits/women/44.jpg',
      role: 'Business Owner'
    },
    {
      id: 3,
      name: 'Amit Kumar',
      location: 'Bangalore',
      rating: 4,
      quote: 'Great experience working with Dream Estate. The agents are knowledgeable and responsive. Found a perfect 2BHK in HSR Layout.',
      image: 'https://randomuser.me/api/portraits/men/45.jpg',
      role: 'Software Engineer'
    },
    {
      id: 4,
      name: 'Neha Gupta',
      location: 'Jaipur',
      rating: 5,
      quote: 'As a first-time home buyer, I was nervous. But the team at Dream Estate made the process so smooth and stress-free. Thank you!',
      image: 'https://randomuser.me/api/portraits/women/68.jpg',
      role: 'Architect'
    },
    {
      id: 5,
      name: 'Vikram Singh',
      location: 'Hyderabad',
      rating: 5,
      quote: 'Best real estate platform in India! Got excellent returns on my investment property. The team\'s market insights were spot on.',
      image: 'https://randomuser.me/api/portraits/men/52.jpg',
      role: 'Investor'
    },
    {
      id: 6,
      name: 'Anjali Desai',
      location: 'Pune',
      rating: 4,
      quote: 'Very professional and transparent service. They helped me sell my property at a great price within just 2 weeks!',
      image: 'https://randomuser.me/api/portraits/women/33.jpg',
      role: 'Doctor'
    }
  ];

  // Partners array - added this (was missing)
  const partners = [
    'https://code-theme.com/html/findhouses/images/partners/11.jpg',
    'https://code-theme.com/html/findhouses/images/partners/15.jpg',
    'https://code-theme.com/html/findhouses/images/partners/13.jpg',
    'https://code-theme.com/html/findhouses/images/partners/12.jpg',
    'https://code-theme.com/html/findhouses/images/partners/13.jpg',
    'https://code-theme.com/html/findhouses/images/partners/14.jpg',
  ];

  const nextReview = () => {
    setActiveReview((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveReview((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const goToReview = (index) => {
    setActiveReview(index);
  };

  return (
    <>
      {/* Hero Section */}
      <section className="bg-white pt-20 md:pt-24 py-12 md:py-16">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-3 py-1 bg-[#FF3C5F]/10 text-[#FF3C5F] rounded-full text-xs font-semibold mb-3">About Dream Estate</span>
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-4">Real estate, made <span className="text-[#FF3C5F]">simpler</span> for you</h2>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-3">Dream Estate is a modern real estate platform built to make buying, selling and renting property straightforward and transparent. We combine verified listings with local expertise so you spend less time filtering and more time choosing what actually fits your life.</p>
              <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-3">From first search to final paperwork, our team helps you compare options, understand true market value and avoid common mistakes. Whether it is a first home, upgrade or investment, we focus on clarity, trust and long‑term relationships.</p>
              <button className="border-2 border-[#FF3C5F] text-[#FF3C5F] px-6 py-2 rounded-full hover:bg-[#FF3C5F] hover:text-white transition-all font-semibold">Read more about us</button>
            </div>
            <div className="relative">
              <img src={aboutImage} alt="Dream Estate team" className="rounded-2xl shadow-2xl w-full object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 bg-[#FF3C5F]/10 text-[#FF3C5F] rounded-full text-xs font-semibold mb-3">What makes us different</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Why choose <span className="text-[#FF3C5F]">Dream Estate</span></h2>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">Full service support, from first property shortlist to keys in your hand.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: 'Wide range of properties', desc: 'Explore curated residential and commercial listings across budgets and cities. From compact studios to premium villas, we keep only serious, relevant options.', icon: '🏠' },
              { title: 'Trusted by clients', desc: 'Transparent communication, verified information and a support team that actually responds. That is why buyers and owners come back to us and refer their friends.', icon: '⭐' },
              { title: 'Financing made easy', desc: 'We connect you with trusted banks, help with documentation and suggest realistic EMI structures so finance does not delay your decision.', icon: '💰' }
            ].map((item, i) => (
              <div key={i} className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all border border-gray-100 group hover:border-[#FF3C5F]/30">
                <div className="text-4xl mb-3">{item.icon}</div>
                <h5 className="font-semibold text-lg mb-2 group-hover:text-[#FF3C5F] transition">{item.title}</h5>
                <p className="text-gray-600 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="inline-block px-3 py-1 bg-[#FF3C5F]/10 text-[#FF3C5F] rounded-full text-xs font-semibold mb-3">People behind the work</span>
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-900 mb-2">Our <span className="text-[#FF3C5F]">team</span></h2>
            <p className="text-gray-600 text-sm md:text-base max-w-2xl mx-auto">A small, focused team that cares about every deal we work on.</p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {teamMembers.map((member, i) => (
              <div key={i} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all group">
                <div className="relative overflow-hidden">
                  <img src={member.image} alt={member.name} className="w-full h-[260px] object-cover object-top transition-transform duration-500 group-hover:scale-110" />
                </div>
                <div className="p-4 text-center">
                  <h5 className="font-bold text-lg mb-1 group-hover:text-[#FF3C5F] transition">{member.name}</h5>
                  <p className="text-gray-500 text-sm">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Reviews Slider */}
      <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#FF3C5F] mb-2">Client Reviews</h2>
            <p className="text-gray-600">Real feedback from buyers and owners who worked with Dream Estate.</p>
          </div>

          <div className="max-w-4xl mx-auto relative">
            {/* Review Card */}
            <div className="bg-white rounded-2xl p-6 md:p-8 shadow-xl text-center transition-all duration-300">
              <div className="relative">
                {/* Quote Icon */}
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="w-12 h-12 bg-[#FF3C5F] rounded-full flex items-center justify-center shadow-lg">
                    <span className="text-white text-2xl">"</span>
                  </div>
                </div>
                
                {/* Review Content */}
                <div className="mt-6">
                  <img 
                    src={reviews[activeReview].image} 
                    alt={reviews[activeReview].name} 
                    className="w-24 h-24 rounded-full object-cover mx-auto mb-4 border-4 border-[#FF3C5F]/20"
                  />
                  <h5 className="text-xl font-bold text-gray-800">{reviews[activeReview].name}</h5>
                  <p className="text-[#FF3C5F] text-sm font-medium">{reviews[activeReview].role}</p>
                  <p className="text-gray-500 text-sm mb-2">{reviews[activeReview].location}</p>
                  <div className="flex justify-center gap-1 mb-4">
                    {[...Array(5)].map((_, i) => (
                      <span key={i} className={`text-xl ${i < reviews[activeReview].rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                        ★
                      </span>
                    ))}
                  </div>
                  <p className="text-gray-600 italic text-sm md:text-base leading-relaxed">
                    "{reviews[activeReview].quote}"
                  </p>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <button 
              onClick={prevReview}
              className="absolute left-0 top-1/2 transform -translate-y-1/2 -ml-4 md:-ml-6 w-10 h-10 bg-white text-[#FF3C5F] rounded-full shadow-lg flex items-center justify-center hover:bg-[#FF3C5F] hover:text-white transition-all duration-300 border border-gray-200"
            >
              ←
            </button>
            <button 
              onClick={nextReview}
              className="absolute right-0 top-1/2 transform -translate-y-1/2 -mr-4 md:-mr-6 w-10 h-10 bg-white text-[#FF3C5F] rounded-full shadow-lg flex items-center justify-center hover:bg-[#FF3C5F] hover:text-white transition-all duration-300 border border-gray-200"
            >
              →
            </button>

            {/* Dots Indicator */}
            <div className="flex justify-center gap-2 mt-6">
              {reviews.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToReview(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    activeReview === index 
                      ? 'w-6 bg-[#FF3C5F]' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            {/* Review Counter */}
            <p className="text-center text-gray-400 text-xs mt-4">
              {activeReview + 1} of {reviews.length} reviews
            </p>
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="py-12 md:py-16 lg:py-20 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold text-[#FF3C5F] mb-2">Our Partners</h2>
            <p className="text-gray-600">Companies that trust Dream Estate with their projects.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 items-center">
            {partners.map((partner, i) => (
              <div key={i} className="flex justify-center">
                <img src={partner} alt="Partner" className="max-h-12 w-auto grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all hover:scale-105" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-[#FF3C5F] to-[#FF6B8A] text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-3">Ready to find your dream home?</h3>
          <p className="text-white/90 mb-6 max-w-2xl mx-auto">Join thousands of happy clients who found their perfect property with Dream Estate.</p>
          <a href="/contact" className="inline-block bg-white text-[#FF3C5F] px-8 py-3 rounded-full font-semibold hover:shadow-lg transition">Get Started Today</a>
        </div>
      </section>
    </>
  );
};

export default About;
// All images from your original HTML file
const locationJaipur = 'https://media.istockphoto.com/id/1467992699/photo/aerial-drone-still-shot-showing-busy-sohna-elevated-highway-toll-road-with-traffic-stuck-at.jpg?s=1024x1024&w=is&k=20&c=44Nkkc_SuNelnnFoNn8DsA4rzaqOPDjtblzqRmFcTkY=';
const locationDelhi = 'https://images.pexels.com/photos/6664212/pexels-photo-6664212.jpeg?auto=compress&cs=tinysrgb&w=1200';
const locationMumbai = 'https://images.pexels.com/photos/313782/pexels-photo-313782.jpeg?auto=compress&cs=tinysrgb&w=1200';
const locationBangalore = 'https://media.istockphoto.com/id/2183842277/photo/aerial-drone-shot-of-delhi-cityscape-with-small-shopping-centers-malls-offices-houses-to.jpg?s=1024x1024&w=is&k=20&c=AD5MkSPLuxrFNw21f-dFpXRM6v0qdLQT2LpcGrdRc-s=';

// Property Images (online)
const propertyImg1 = 'https://images.pexels.com/photos/439416/pexels-photo-439416.jpeg?auto=compress&cs=tinysrgb&w=1200';
const propertyImg2 = 'https://images.pexels.com/photos/439391/pexels-photo-439391.jpeg?auto=compress&cs=tinysrgb&w=1200';
const propertyImg3 = 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200';
const propertyImg4 = 'https://images.pexels.com/photos/106399/pexels-photo-106399.jpeg?auto=compress&cs=tinysrgb&w=1200';
const propertyImg5 = 'https://images.pexels.com/photos/323705/pexels-photo-323705.jpeg?auto=compress&cs=tinysrgb&w=1200';
const propertyImg6 = 'https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg?auto=compress&cs=tinysrgb&w=1200';
const propertyImg7 = 'https://images.pexels.com/photos/210617/pexels-photo-210617.jpeg?auto=compress&cs=tinysrgb&w=1200';
const propertyImg8 = 'https://images.pexels.com/photos/259580/pexels-photo-259580.jpeg?auto=compress&cs=tinysrgb&w=1200';
const propertyImg9 = 'https://images.pexels.com/photos/439392/pexels-photo-439392.jpeg?auto=compress&cs=tinysrgb&w=1200';
const propertyImg10 = 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200';

const propertyImages = [propertyImg1, propertyImg2, propertyImg3, propertyImg4, propertyImg5, propertyImg6, propertyImg7, propertyImg8, propertyImg9, propertyImg10];

// Agent Images
import man1 from '../assets/images/man1.jpg';
import man2 from '../assets/images/man2.jpg';
import man3 from '../assets/images/man3.jpg';
import man4 from '../assets/images/man4.jpg';
import man5 from '../assets/images/man5.jpeg';
import logo from '../assets/images/logo.jpeg';
import propertyLocal from '../assets/images/property.jpg';

// Blog Images
const blog1 = 'https://images.unsplash.com/photo-1758523671819-06a0f1941520?q=80&w=1332&auto=format&fit=crop';
const blog2 = 'https://images.pexels.com/photos/8293651/pexels-photo-8293651.jpeg?auto=compress&cs=tinysrgb&w=1200';
const blog3 = 'https://plus.unsplash.com/premium_photo-1682089185714-4ef8b7f0e9a8?q=80&w=1170&auto=format&fit=crop';

// Export individual images
export { man1, man2, man3, man4, man5, logo, propertyLocal };

// Generate 40 Properties
export const properties = [];
const locations = [
  'Vaishali Nagar, Jaipur', 'Golf Course Road, Gurgaon', 'Andheri West, Mumbai', 'Lower Parel, Mumbai',
  'Cyber City, Gurgaon', 'Ajmer Road, Jaipur', 'HSR Layout, Bangalore', 'Banjara Hills, Hyderabad',
  'Koramangala, Bangalore', 'DLF Phase 5, Gurgaon', 'Jubilee Hills, Hyderabad', 'Powai, Mumbai',
  'Indiranagar, Bangalore', 'Connaught Place, Delhi', 'Salt Lake City, Kolkata', 'Pimple Saudagar, Pune'
];

const propertyTypes = ['apartment', 'villa', 'plot', 'commercial'];
const listingTypes = ['sale', 'rent', 'sale', 'rent', 'sale', 'commercial'];
const titles = [
  'Luxury 3BHK Apartment', 'Premium 4BHK Villa', 'Compact Studio', 'Luxury Penthouse',
  'Office Space', 'Residential Plot', '2BHK Family Home', 'Independent House',
  'Commercial Shop', 'Farmhouse', 'Serviced Apartment', 'Row House'
];

for (let i = 1; i <= 40; i++) {
  const type = listingTypes[i % listingTypes.length];
  const propertyType = propertyTypes[i % propertyTypes.length];
  const price = type === 'sale' ? `₹ ${Math.floor(Math.random() * 500 + 30)} Lakh` : `₹ ${Math.floor(Math.random() * 100 + 20)}K / month`;
  const beds = propertyType === 'apartment' ? Math.floor(Math.random() * 4) + 1 : propertyType === 'villa' ? Math.floor(Math.random() * 5) + 3 : 0;
  const baths = beds > 0 ? beds + (Math.random() > 0.5 ? 1 : 0) : Math.floor(Math.random() * 3) + 1;
  const area = propertyType === 'plot' ? Math.floor(Math.random() * 500 + 100) : Math.floor(Math.random() * 3000 + 500);
  
  properties.push({
    id: i,
    title: `${titles[i % titles.length]} ${i}`,
    location: locations[i % locations.length],
    price: price,
    note: type === 'sale' ? 'Negotiable' : 'Maintenance extra',
    beds: beds,
    baths: baths,
    area: area,
    type: type,
    featured: i <= 6,
    image: propertyImages[i % propertyImages.length]
  });
}

export const agents = [
  { id: 1, name: 'Rahul Sharma', role: 'Residential Specialist - Jaipur', rating: 4.9, deals: 120, image: man1 },
  { id: 2, name: 'Neha Kapoor', role: 'Luxury & NRI Desk - Delhi NCR', rating: 4.8, deals: 95, image: man2 },
  { id: 3, name: 'Arjun Mehta', role: 'Investment Properties - Mumbai', rating: 4.7, deals: 80, image: man3 },
  { id: 4, name: 'Lokendra Singh', role: 'Founder & CEO', rating: 4.9, deals: 150, image: man5 },
  { id: 5, name: 'Dishant Saini', role: 'Team Leader', rating: 4.8, deals: 110, image: man4 },
];

export const blogs = [
  { id: 1, title: 'First-time home buyer checklist', excerpt: 'Understand documents, budgeting and site visit checklists before you book.', date: 'April 1, 2026', author: 'Pawan Kumar', image: blog1 },
  { id: 2, title: 'Top 5 investment areas in Jaipur', excerpt: 'Where prices are growing and rental demand is strong in 2026.', date: 'April 2, 2026', author: 'Abhishek Sharma', image: blog2 },
  { id: 3, title: 'How to evaluate a builder project', excerpt: 'Reputation, RERA, possession timelines and construction quality checklist.', date: 'April 3, 2026', author: 'Lokendra Singh', image: blog3 },
];

// src/data/data.js - Add this export
export const locationsData = [
  { name: 'Jaipur', properties: 320, image: locationJaipur },
  { name: 'Delhi NCR', properties: 540, image: locationDelhi },
  { name: 'Mumbai', properties: 410, image: locationMumbai },
  { name: 'Bangalore', properties: 280, image: locationBangalore },
];

export const aboutImage = propertyLocal;
export const logoImage = logo;
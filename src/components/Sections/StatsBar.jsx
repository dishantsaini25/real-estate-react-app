// src/components/Sections/StatsBar.jsx
import { properties, agents, locationsData } from '../../data/data';

const StatsBar = () => {
  const stats = [
    { number: properties.length > 0 ? `${properties.length}+` : '4,500+', label: 'Active listings', icon: '🏠' },
    { number: agents.length > 0 ? `${agents.length}+` : '120+', label: 'Trusted agents', icon: '👥' },
    { number: locationsData.length > 0 ? `${locationsData.length}+` : '15+', label: 'Cities covered', icon: '📍' },
    { number: '9.2/10', label: 'Average rating', icon: '⭐' },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-12">
      {stats.map((stat, index) => (
        <div 
          key={index} 
          className="bg-black/50 backdrop-blur-sm rounded-xl p-4 text-center hover:bg-black/60 transition-all duration-300 transform hover:scale-105"
        >
          <div className="text-2xl mb-1">{stat.icon}</div>
          <h3 className="text-xl md:text-2xl font-bold text-white">{stat.number}</h3>
          <p className="text-xs text-gray-300 mt-1">{stat.label}</p>
        </div>
      ))}
    </div>
  );
};

export default StatsBar;
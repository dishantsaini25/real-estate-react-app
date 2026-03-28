import { FaStar, FaPhone, FaEnvelope } from 'react-icons/fa';

const AgentCard = ({ agent }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col md:flex-row items-center gap-6 group cursor-pointer">
      <div className="relative flex-shrink-0">
        <img 
          src={agent.image} 
          alt={agent.name} 
          className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover object-top border-4 border-white shadow-lg group-hover:border-[#FF3C5F] transition-all duration-300" 
        />
        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 bg-[#FF3C5F] text-white text-xs px-2 py-0.5 rounded-full whitespace-nowrap flex items-center gap-1">
          <FaStar className="text-xs" /> {agent.rating}
        </div>
      </div>
      <div className="flex-1 text-center md:text-left">
        <h5 className="font-bold text-lg mb-1 group-hover:text-[#FF3C5F] transition">{agent.name}</h5>
        <p className="text-gray-500 text-sm mb-1">{agent.role}</p>
        <p className="text-gray-400 text-xs mb-3 flex items-center justify-center md:justify-start gap-2">
          <FaPhone className="text-[#FF3C5F]" /> {agent.deals}+ deals closed
        </p>
        <button className="border-2 border-[#FF3C5F] text-[#FF3C5F] px-4 py-1.5 rounded-full text-sm font-medium hover:bg-[#FF3C5F] hover:text-white transition">
          View profile
        </button>
      </div>
    </div>
  );
};

export default AgentCard;
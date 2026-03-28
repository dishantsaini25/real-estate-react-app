import { FaUser, FaCalendar, FaArrowRight } from 'react-icons/fa';

const BlogCard = ({ blog }) => {
  return (
    <div className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 group">
      <img src={blog.image} alt={blog.title} className="w-full h-[200px] object-cover transition-transform duration-500 group-hover:scale-105" />
      <div className="p-4">
        <h5 className="font-semibold text-lg mb-2 group-hover:text-[#FF3C5F] transition">{blog.title}</h5>
        <p className="text-gray-600 text-sm mb-3">{blog.excerpt}</p>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-xs text-gray-500"><FaUser className="text-[#FF3C5F]" /> {blog.author}</div>
            <div className="flex items-center gap-1 text-xs text-gray-500"><FaCalendar className="text-[#FF3C5F]" /> {blog.date}</div>
          </div>
          <a href="#" className="text-[#FF3C5F] text-sm font-semibold hover:underline flex items-center gap-1">Read More <FaArrowRight /></a>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;
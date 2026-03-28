import { useState } from 'react';
import BlogCard from '../components/UI/BlogCard';
import { blogs } from '../data/data';

const Blog = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 6;

  const filteredPosts = blogs.filter(blog => 
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.excerpt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const currentPosts = filteredPosts.slice((currentPage - 1) * postsPerPage, currentPage * postsPerPage);
  const totalPages = Math.ceil(filteredPosts.length / postsPerPage);

  return (
    <>
      <section className="bg-gradient-to-r from-[#FF3C5F] to-[#FF6B8A] text-white py-16 md:py-20 text-center">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-semibold mb-3">Insights, tips & updates</span>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-3">Real Estate Blog</h1>
          <p className="text-white/90 max-w-2xl mx-auto">Stories, market trends and advice to help you buy, sell and invest smarter.</p>
        </div>
      </section>

      <section className="py-12 md:py-16 lg:py-20 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="relative mb-6">
                <input type="text" placeholder="Search articles..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} className="w-full px-4 py-3 pl-10 border rounded-lg focus:outline-none focus:ring-2 focus:ring-[#FF3C5F]" />
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">🔍</span>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {currentPosts.map(blog => <BlogCard key={blog.id} blog={blog} />)}
              </div>
              {filteredPosts.length === 0 && <div className="text-center py-12"><p>No articles found.</p></div>}
              {totalPages > 1 && (
                <div className="flex justify-center gap-2 mt-8">
                  <button onClick={() => setCurrentPage(p => Math.max(1, p-1))} disabled={currentPage === 1} className="px-3 py-1 rounded-full bg-gray-200 disabled:opacity-50">Previous</button>
                  {[...Array(totalPages)].map((_, i) => (
                    <button key={i} onClick={() => setCurrentPage(i+1)} className={`px-3 py-1 rounded-full ${currentPage === i+1 ? 'bg-[#FF3C5F] text-white' : 'bg-gray-200'}`}>{i+1}</button>
                  ))}
                  <button onClick={() => setCurrentPage(p => Math.min(totalPages, p+1))} disabled={currentPage === totalPages} className="px-3 py-1 rounded-full bg-gray-200 disabled:opacity-50">Next</button>
                </div>
              )}
            </div>
            <div className="space-y-6">
              <div className="bg-white rounded-xl p-5 shadow-md"><h3 className="font-bold text-lg mb-4">Categories</h3>
                <ul className="space-y-2"><li><button className="w-full text-left py-2 px-3 rounded-lg hover:bg-gray-100">All Posts ({blogs.length})</button></li></ul>
              </div>
              <div className="bg-white rounded-xl p-5 shadow-md"><h3 className="font-bold text-lg mb-4">Recent Posts</h3>
                <ul className="space-y-3">{blogs.slice(0, 4).map(blog => (<li key={blog.id}><a href="#" className="flex gap-3"><img src={blog.image} className="w-16 h-16 rounded-lg object-cover" /><div><h4 className="font-medium text-sm">{blog.title}</h4><p className="text-xs text-gray-500">{blog.date}</p></div></a></li>))}</ul>
              </div>
              <div className="bg-gradient-to-r from-[#FF3C5F] to-[#FF6B8A] rounded-xl p-5 text-white"><h3 className="font-bold text-lg mb-2">Subscribe to Newsletter</h3><p className="text-sm mb-4">Get the latest real estate insights.</p><input type="email" placeholder="Your email" className="w-full px-3 py-2 rounded-lg text-gray-800 mb-2" /><button className="w-full bg-white text-[#FF3C5F] py-2 rounded-lg font-semibold">Subscribe</button></div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Blog;
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookOpen, Calendar, User, ChevronRight, Search } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function BlogsPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  // Placeholder blog data - replace with API call
  const blogs = [
    {
      id: 1,
      title: 'Top 10 Must-Have Items for New Moms',
      excerpt: 'Essential products every new mom needs to make parenting easier and more enjoyable.',
      category: 'Parenting Tips',
      author: 'Sarah Johnson',
      date: '2024-11-20',
      image: '/placeholder-blog1.jpg',
      readTime: '5 min read'
    },
    {
      id: 2,
      title: 'Choosing the Right Diapers for Your Baby',
      excerpt: 'A comprehensive guide to selecting the best diapers based on your baby\'s needs and your budget.',
      category: 'Product Guides',
      author: 'Mary Adeyemi',
      date: '2024-11-18',
      image: '/placeholder-blog2.jpg',
      readTime: '7 min read'
    },
    {
      id: 3,
      title: 'Safe Feeding Practices for Infants',
      excerpt: 'Learn the best practices for feeding your baby safely and ensuring proper nutrition.',
      category: 'Health & Safety',
      author: 'Dr. Amina Mohammed',
      date: '2024-11-15',
      image: '/placeholder-blog3.jpg',
      readTime: '6 min read'
    },
    {
      id: 4,
      title: 'Creating a Safe Play Environment',
      excerpt: 'Tips for setting up a safe and stimulating play area for your little ones.',
      category: 'Safety',
      author: 'Grace Okon',
      date: '2024-11-12',
      image: '/placeholder-blog4.jpg',
      readTime: '4 min read'
    },
    {
      id: 5,
      title: 'The Benefits of Reading to Your Baby',
      excerpt: 'Discover how early reading can boost your child\'s development and strengthen your bond.',
      category: 'Child Development',
      author: 'Blessing Nnamdi',
      date: '2024-11-10',
      image: '/placeholder-blog5.jpg',
      readTime: '5 min read'
    },
    {
      id: 6,
      title: 'Budget-Friendly Baby Shopping Tips',
      excerpt: 'Smart strategies for buying quality baby products without breaking the bank.',
      category: 'Money Saving',
      author: 'Funke Ajayi',
      date: '2024-11-08',
      image: '/placeholder-blog6.jpg',
      readTime: '6 min read'
    }
  ];

  const categories = ['All', 'Parenting Tips', 'Product Guides', 'Health & Safety', 'Child Development', 'Money Saving'];
  const [selectedCategory, setSelectedCategory] = useState('All');

  const filteredBlogs = blogs.filter(blog => {
    const matchesCategory = selectedCategory === 'All' || blog.category === selectedCategory;
    const matchesSearch = blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         blog.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-[#FF2E51] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
              <BookOpen className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Parenting Blog
            </h1>
            <p className="text-xl text-white/90 mb-8">
              Tips, guides, and stories for moms by moms
            </p>

            {/* Search Bar */}
            <div className="max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search articles..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <Search className="absolute left-4 top-3.5 h-5 w-5 text-gray-400" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Categories */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-8">
          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  selectedCategory === category
                    ? 'bg-secondary text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Blog Grid */}
        {filteredBlogs.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <BookOpen className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No articles found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredBlogs.map((blog) => (
              <article
                key={blog.id}
                className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => navigate(`/blog/${blog.id}`)}
              >
                <div className="aspect-video bg-gradient-to-br from-secondary-100 to-pink-100 flex items-center justify-center">
                  <BookOpen className="h-16 w-16 text-secondary-300" />
                </div>
                <div className="p-6">
                  <div className="flex items-center space-x-2 mb-3">
                    <span className="px-3 py-1 bg-secondary-50 text-secondary text-xs font-medium rounded-full">
                      {blog.category}
                    </span>
                    <span className="text-gray-400 text-xs">{blog.readTime}</span>
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2">
                    {blog.title}
                  </h2>
                  <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                    {blog.excerpt}
                  </p>
                  <div className="flex items-center justify-between text-sm text-gray-500">
                    <div className="flex items-center space-x-2">
                      <User className="h-4 w-4" />
                      <span>{blog.author}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(blog.date).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <button className="flex items-center space-x-2 text-secondary hover:text-secondary-600 font-medium text-sm">
                      <span>Read More</span>
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

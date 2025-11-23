//src/pages/HomePage.jsx
import React, { useState, useEffect } from 'react';
import { ShoppingBag, Search, Menu, Star, ArrowRight, Users, Award, Truck, Plus, Heart, Baby, Book, Gift, Shield, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { URL } from '../url';
import { useCart } from '../context/CartContext';
import logo from '../assets/logo.jpg'
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import hero from '../assets/hero.jpg'

export default function HomePage() {
  const navigate = useNavigate();
  const { cartCount, addToCart } = useCart();

  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // KlickAfrica Categories
  const categories = [
    {
      name: 'Diapers',
      path: '/category/diapers',
      icon: Baby,
      description: 'Soft & absorbent diapers',
      color: 'from-pink-400 to-pink-600'
    },
    {
      name: 'Feeding',
      path: '/category/feeding',
      icon: Heart,
      description: 'Bottles, bibs & more',
      color: 'from-purple-400 to-purple-600'
    },
    {
      name: 'Books',
      path: '/category/books',
      icon: Book,
      description: 'Educational books',
      color: 'from-blue-400 to-blue-600'
    },
    {
      name: 'Playtime & Toys',
      path: '/category/playtime-toys',
      icon: Gift,
      description: 'Fun & learning toys',
      color: 'from-yellow-400 to-orange-500'
    },
    {
      name: 'Health & Safety',
      path: '/category/health-safety',
      icon: Shield,
      description: 'Keep baby safe',
      color: 'from-green-400 to-green-600'
    },
    {
      name: 'Bathtime',
      path: '/category/bathtime',
      icon: Sparkles,
      description: 'Bath essentials',
      color: 'from-cyan-400 to-cyan-600'
    },
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);

      // Fetch featured products
      const productsResponse = await fetch(`${URL}/api/products/featured?limit=6`);
      const productsData = await productsResponse.json();

      setFeaturedProducts(productsData.products || []);
    } catch (err) {
      console.error('Error fetching data:', err);
      setError('Failed to load data. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleAddToCart = async (product) => {
    const selectedFlavor = getDefaultFlavor(product);
    const selectedSize = getDefaultSize(product);

    const result = await addToCart(product, 1, selectedFlavor, selectedSize);

    if (result.success) {
      alert(result.message);
    } else {
      alert(result.message || 'Failed to add product to cart');
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      const response = await fetch(`${URL}/api/products?search=${encodeURIComponent(searchQuery)}&limit=20`);
      const data = await response.json();

      console.log('Search results:', data.products);
      alert(`Found ${data.products.length} products for "${searchQuery}"`);
    } catch (err) {
      console.error('Error searching products:', err);
      alert('Search failed. Please try again.');
    }
  };

  

  const getDefaultFlavor = (product) => {
    if (product.flavors && product.flavors.length > 0) {
      return product.flavors[0];
    }
    return null;
  };

  const getDefaultSize = (product) => {
    if (product.sizes && product.sizes.length > 0) {
      return product.sizes[0].size;
    }
    return null;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-secondary mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-600 mb-4">{error}</p>
          <button
            onClick={fetchData}
            className="bg-secondary text-white px-4 py-2 rounded-lg hover:bg-secondary-600 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <Navbar />

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-pink-50 via-purple-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <div className="inline-flex items-center space-x-2 bg-secondary-50 text-secondary px-4 py-2 rounded-full">
                  <Heart className="h-4 w-4" />
                  <span className="text-sm font-medium">For moms by moms</span>
                </div>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  Everything Your
                  <span className="text-secondary block">Little One Needs</span>
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  KlickAfrica is your trusted online store for baby essentials, toys, books, and more. Quality products curated by moms who understand what you need.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={() => navigate('/products')}
                  className="bg-[#FF2E51] text-white px-8 py-4 rounded-lg font-semibold hover:bg-secondary-600 transition-colors flex items-center justify-center space-x-2"
                >
                  <span>Shop Now</span>
                  <ArrowRight className="h-5 w-5" />
                </button>
                <button
                  onClick={() => navigate('/sales')}
                  className="border-2 border-secondary text-secondary px-8 py-4 rounded-lg font-semibold hover:bg-secondary-50 transition-colors"
                >
                  View Sales & Offers
                </button>
              </div>

              {/* Stats */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 pt-8">
                <div className="flex items-center space-x-2">
                  <Users className="h-5 w-5 text-secondary" />
                  <span className="text-gray-600">5k+ Happy Moms</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Award className="h-5 w-5 text-secondary" />
                  <span className="text-gray-600">Premium Quality</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Shield className="h-5 w-5 text-secondary" />
                  <span className="text-gray-600">100% Safe Products</span>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-secondary-100 to-pink-200 rounded-3xl p-2 shadow-2xl">
                <img
                  src="https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=800&h=600&fit=crop"
                  alt="Happy Mom and Baby"
                  className="w-full h-96 object-cover rounded-2xl"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-xl shadow-lg">
                <div className="flex items-center space-x-2">
                  <Truck className="h-5 w-5 text-secondary" />
                  <span className="text-sm font-medium">Fast delivery all over Nigeria</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Shop by Category</h2>
            <p className="text-xl text-gray-600">Everything your baby needs, all in one place</p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {categories.map((category) => {
              const IconComponent = category.icon;
              return (
                <div
                  key={category.name}
                  className="group cursor-pointer"
                  onClick={() => navigate(category.path)}
                >
                  <div className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-secondary-200 text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                      <IconComponent className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="font-semibold text-gray-900 mb-1 text-sm">{category.name}</h3>
                    <p className="text-xs text-gray-500">{category.description}</p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Additional Categories Row */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mt-6">
            <div
              className="bg-gradient-to-r from-secondary to-pink-500 rounded-2xl p-6 text-white cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => navigate('/category/prelove')}
            >
              <h3 className="font-bold text-lg mb-1">Prelove</h3>
              <p className="text-sm text-white/90">Gently used items</p>
            </div>
            <div
              className="bg-gradient-to-r from-purple-500 to-indigo-500 rounded-2xl p-6 text-white cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => navigate('/category/health')}
            >
              <h3 className="font-bold text-lg mb-1">Health</h3>
              <p className="text-sm text-white/90">Wellness products</p>
            </div>
            <div
              className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-6 text-white cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => navigate('/category/klickmas-store')}
            >
              <h3 className="font-bold text-lg mb-1">Klickmas Store</h3>
              <p className="text-sm text-white/90">Holiday specials</p>
            </div>
            <div
              className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white cursor-pointer hover:shadow-xl transition-shadow"
              onClick={() => navigate('/blogs')}
            >
              <h3 className="font-bold text-lg mb-1">Parenting Blog</h3>
              <p className="text-sm text-white/90">Tips & guides</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Trending Products</h2>
            <p className="text-xl text-gray-600">Best-sellers loved by moms across Africa</p>
          </div>

          {featuredProducts.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-gray-600 mb-6">No featured products available at the moment.</p>
              <button
                onClick={() => navigate('/products')}
                className="bg-secondary text-white px-8 py-3 rounded-lg hover:bg-secondary-600 transition-colors"
              >
                Browse All Products
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProducts.map((product) => (
                <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100">
                  <div className="aspect-square overflow-hidden bg-gray-50">
                    <img
                      src={product.imageUrl || 'https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400&h=400&fit=crop'}
                      alt={product.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300 cursor-pointer"
                      onClick={() => navigate(`/product/${product.id}`)}
                    />
                  </div>
                  <div className="p-6">
                    <div className="mb-2">
                      <span className="text-xs text-secondary font-medium">
                        {product.brand?.name || 'KlickAfrica'}
                      </span>
                    </div>
                    <h3
                      className="font-semibold text-lg text-gray-900 mb-2 cursor-pointer hover:text-secondary line-clamp-2"
                      onClick={() => navigate(`/product/${product.id}`)}
                    >
                      {product.name}
                    </h3>

                    <div className="flex items-center space-x-2 mb-3">
                      <div className="flex items-center">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${i < Math.floor(product.rating || 4.5) ? 'text-yellow-400 fill-current' : 'text-gray-300'}`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-gray-600">({product.reviewCount || 0})</span>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      <div className="flex flex-col">
                        <span className="text-2xl font-bold text-gray-900">₦{Number(product.price).toLocaleString()}</span>
                        {product.originalPrice && product.originalPrice > product.price && (
                          <span className="text-sm text-gray-500 line-through">₦{Number(product.originalPrice).toLocaleString()}</span>
                        )}
                      </div>
                      <button
                        onClick={() => handleAddToCart(product)}
                        className="bg-secondary text-white px-4 py-2 rounded-lg hover:bg-secondary-600 transition-colors flex items-center space-x-1"
                      >
                        <Plus className="h-4 w-4" />
                        <span className="text-sm">Add</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="text-center mt-12">
            <button
              onClick={() => navigate('/products')}
              className="inline-flex items-center space-x-2 text-secondary hover:text-secondary-600 font-semibold"
            >
              <span>View All Products</span>
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* Special Offers Banner */}
      <section className="py-16 bg-gradient-to-r from-secondary via-pink-500 to-purple-500">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <Heart className="h-12 w-12 text-white mx-auto mb-4" />
          <h2 className="text-4xl font-bold text-white mb-6">
            Special Offers Just for You!
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of happy moms who trust KlickAfrica for quality baby products
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/sales')}
              className="bg-white text-secondary px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              View Sales & Offers
            </button>
            <button
              onClick={() => navigate('/products')}
              className="border-2 border-white text-white px-8 py-4 rounded-lg font-semibold hover:bg-white/10 transition-colors"
            >
              Shop All Products
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
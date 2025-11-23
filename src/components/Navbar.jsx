// components/Navbar.jsx
import React, { useState } from 'react';
import { ShoppingBag, Search, Menu, X, Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { URL } from '../url';
import logo2 from '../assets/logo2.jpg';

export default function Navbar() {
  const navigate = useNavigate();
  const { cartCount } = useCart();
  const [searchQuery, setSearchQuery] = useState('');
  const [showMobileSearch, setShowMobileSearch] = useState(false);
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const categories = [
    { name: 'Home', path: '/' },
    { name: 'Diapers', path: '/category/diapers' },
    { name: 'Health', path: '/category/health' },
    { name: 'Feeding', path: '/category/feeding' },
    { name: 'Books', path: '/category/books' },
    { name: 'Prelove', path: '/category/prelove' },
    { name: 'Playtime & Toys', path: '/category/playtime-toys' },
    { name: 'Health & Safety', path: '/category/health-safety' },
    { name: 'Bathtime', path: '/category/bathtime' },
    { name: 'Klickmas Store', path: '/category/klickmas-store' },
    { name: 'Blogs', path: '/blogs' },
  ];

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    try {
      // Navigate to products page with search query
      navigate(`/products?search=${encodeURIComponent(searchQuery)}`);
    } catch (err) {
      console.error('Error during search:', err);
      alert('Search failed. Please try again.');
    }
  };

  const handleLogoClick = () => {
    navigate('/');
  };

  const handleCartClick = () => {
    navigate('/cart');
  };

  const handleCategoryClick = (path) => {
    navigate(path);
    setShowMobileMenu(false);
  };

  return (
    <>
      <nav className="bg-white shadow-sm border-b border-gray-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex items-center space-x-2">
              <div
                onClick={handleLogoClick}
                className="cursor-pointer flex items-center space-x-2"
              >
                <img src={logo2} className='w-12 h-12 rounded-md object-cover' alt="KlickAfrica Logo" />
                <div className="flex flex-col">
                  <span className="font-bold text-xl text-secondary">KlickAfrica</span>
                  <span className="text-xs text-gray-500 italic hidden sm:block">For moms by moms</span>
                </div>
              </div>
            </div>

            {/* Search Bar - Desktop */}
            <div className="hidden md:flex flex-1 max-w-lg mx-8">
              <form onSubmit={handleSearch} className="relative w-full">
                <input
                  type="text"
                  placeholder="Search for baby essentials..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </form>
            </div>

            {/* Right Navigation */}
            <div className="flex items-center space-x-2 sm:space-x-4">
              {/* Mobile Search Toggle */}
              <button
                onClick={() => setShowMobileSearch(!showMobileSearch)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors md:hidden"
              >
                <Search className="h-5 w-5 text-gray-600" />
              </button>

              {/* Sales & Offers */}
              <button
                onClick={() => navigate('/sales')}
                className="hidden lg:flex items-center space-x-1 px-3 py-1.5 bg-secondary text-white rounded-lg hover:bg-secondary-600 transition-colors text-sm font-medium"
              >
                <Heart className="h-4 w-4" />
                <span>Sales & Offers</span>
              </button>

              <button
                onClick={() => navigate('/login')}
                className='bg-secondary text-white px-4 sm:px-6 py-1.5 rounded-lg hover:bg-secondary-600 transition-colors text-sm font-medium'
              >
                Login
              </button>

              {/* Cart Button */}
              <button
                onClick={handleCartClick}
                className="relative p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ShoppingBag className="h-5 w-5 text-gray-600" />
                {cartCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-secondary text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Mobile Menu Button */}
              <button
                onClick={() => setShowMobileMenu(!showMobileMenu)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors md:hidden"
              >
                {showMobileMenu ? <X className="h-5 w-5 text-gray-600" /> : <Menu className="h-5 w-5 text-gray-600" />}
              </button>
            </div>
          </div>

          {/* Mobile Search Bar */}
          {showMobileSearch && (
            <div className="md:hidden pb-4">
              <form onSubmit={handleSearch} className="relative">
                <input
                  type="text"
                  placeholder="Search for baby essentials..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </form>
            </div>
          )}

          {/* Desktop Categories */}
          <div className="hidden md:flex items-center space-x-1 py-3 overflow-x-auto scrollbar-hide border-t border-gray-100">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => handleCategoryClick(category.path)}
                className="px-3 py-1.5 text-sm font-medium text-gray-700 hover:text-secondary hover:bg-secondary-50 rounded-lg transition-colors whitespace-nowrap"
              >
                {category.name}
              </button>
            ))}
            <button
              onClick={() => navigate('/sales')}
              className="px-3 py-1.5 text-sm font-medium text-secondary bg-secondary-50 rounded-lg hover:bg-secondary-100 transition-colors whitespace-nowrap"
            >
              Sales & Offers
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      {showMobileMenu && (
        <div className="md:hidden fixed inset-0 top-16 bg-white z-40 overflow-y-auto">
          <div className="px-4 py-6 space-y-1">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => handleCategoryClick(category.path)}
                className="block w-full text-left px-4 py-3 text-base font-medium text-gray-700 hover:bg-secondary-50 hover:text-secondary rounded-lg transition-colors"
              >
                {category.name}
              </button>
            ))}
            <button
              onClick={() => {
                navigate('/sales');
                setShowMobileMenu(false);
              }}
              className="block w-full text-left px-4 py-3 text-base font-medium text-secondary bg-secondary-50 rounded-lg hover:bg-secondary-100 transition-colors"
            >
              Sales & Offers
            </button>
          </div>
        </div>
      )}
    </>
  );
}
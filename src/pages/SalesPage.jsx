import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Tag, Percent, Clock, Heart } from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { URL } from '../url';

export default function SalesPage() {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');

  useEffect(() => {
    fetchSalesProducts();
  }, []);

  const fetchSalesProducts = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`${URL}/api/products`);
      // Filter products with discounts or sales
      const salesProducts = response.data.filter(product =>
        product.discount > 0 || product.onSale
      );
      setProducts(salesProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const filteredProducts = products.filter(product => {
    if (activeTab === 'all') return true;
    if (activeTab === 'flash') return product.flashSale;
    if (activeTab === 'clearance') return product.clearance;
    if (activeTab === 'featured') return product.featured;
    return true;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Hero Section */}
      <div className="bg-[#FF2E51] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-4">
              <Heart className="h-8 w-8 text-white" />
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              Sales & Special Offers
            </h1>
            <p className="text-xl text-white/90 mb-6">
              Amazing deals on baby essentials - For moms by moms
            </p>
            <div className="flex items-center justify-center space-x-2 text-white/90">
              <Clock className="h-5 w-5" />
              <span className="text-sm">Limited time offers - Don't miss out!</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="bg-white border-b sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-8 overflow-x-auto">
            <button
              onClick={() => setActiveTab('all')}
              className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === 'all'
                  ? 'border-secondary text-secondary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              All Offers
            </button>
            <button
              onClick={() => setActiveTab('flash')}
              className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === 'flash'
                  ? 'border-secondary text-secondary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Flash Sales
            </button>
            <button
              onClick={() => setActiveTab('clearance')}
              className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === 'clearance'
                  ? 'border-secondary text-secondary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Clearance
            </button>
            <button
              onClick={() => setActiveTab('featured')}
              className={`py-4 px-2 border-b-2 font-medium text-sm whitespace-nowrap transition-colors ${
                activeTab === 'featured'
                  ? 'border-secondary text-secondary'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              Featured Deals
            </button>
          </div>
        </div>
      </div>

      {/* Promo Banners */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg p-6 text-white">
            <Tag className="h-8 w-8 mb-3" />
            <h3 className="text-xl font-bold mb-2">Up to 50% Off</h3>
            <p className="text-white/90 text-sm">On selected baby products</p>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg p-6 text-white">
            <Percent className="h-8 w-8 mb-3" />
            <h3 className="text-xl font-bold mb-2">Extra 10% Off</h3>
            <p className="text-white/90 text-sm">For first-time moms</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-red-500 rounded-lg p-6 text-white">
            <Clock className="h-8 w-8 mb-3" />
            <h3 className="text-xl font-bold mb-2">Flash Deals</h3>
            <p className="text-white/90 text-sm">Limited time offers daily</p>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary"></div>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <Tag className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No sales available</h3>
            <p className="text-gray-600 mb-6">
              Check back soon for amazing deals on baby essentials!
            </p>
            <button
              onClick={() => navigate('/products')}
              className="bg-secondary text-white px-6 py-3 rounded-lg hover:bg-secondary-600 transition-colors"
            >
              Browse All Products
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-gray-900">
                {filteredProducts.length} Amazing Deals
              </h2>
              <p className="text-gray-600">Save big on quality baby products</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>

      <Footer />
    </div>
  );
}

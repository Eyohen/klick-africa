import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ChevronRight, Filter, SlidersHorizontal } from 'lucide-react';
import axios from 'axios';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import ProductCard from '../components/ProductCard';
import { URL } from '../url';

export default function CategoryPage() {
  const { category } = useParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortBy, setSortBy] = useState('newest');
  const [priceRange, setPriceRange] = useState('all');

  const categoryNames = {
    'diapers': 'Diapers',
    'health': 'Health',
    'feeding': 'Feeding',
    'books': 'Books',
    'prelove': 'Prelove',
    'playtime-toys': 'Playtime & Toys',
    'health-safety': 'Health & Safety',
    'bathtime': 'Bathtime',
    'klickmas-store': 'Klickmas Store',
  };

  const categoryDescriptions = {
    'diapers': 'Quality diapers and changing essentials for your little ones',
    'health': 'Health and wellness products for babies and toddlers',
    'feeding': 'Feeding bottles, bibs, and mealtime essentials',
    'books': 'Educational and entertaining books for children',
    'prelove': 'Gently used baby items at great prices',
    'playtime-toys': 'Fun and educational toys for all ages',
    'health-safety': 'Safety products to protect your precious ones',
    'bathtime': 'Bath essentials for a fun and safe bathtime',
    'klickmas-store': 'Special holiday gifts and festive items',
  };

  useEffect(() => {
    fetchProducts();
  }, [category, sortBy, priceRange]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      // First, get all products and filter by category name
      const response = await axios.get(`${URL}/api/products?limit=100`);

      // Filter products by category name matching the URL parameter
      const categoryName = categoryNames[category];
      let filteredProducts = response.data.products.filter(product => {
        return product.category && product.category.name === categoryName;
      });

      // Apply price filter
      if (priceRange !== 'all') {
        filteredProducts = filteredProducts.filter(product => {
          const price = product.price;
          if (priceRange === 'under-5000') return price < 5000;
          if (priceRange === '5000-10000') return price >= 5000 && price < 10000;
          if (priceRange === '10000-20000') return price >= 10000 && price < 20000;
          if (priceRange === 'above-20000') return price >= 20000;
          return true;
        });
      }

      // Apply sorting
      filteredProducts.sort((a, b) => {
        if (sortBy === 'price-low') return a.price - b.price;
        if (sortBy === 'price-high') return b.price - a.price;
        if (sortBy === 'name') return a.name.localeCompare(b.name);
        return new Date(b.createdAt) - new Date(a.createdAt); // newest
      });

      setProducts(filteredProducts);
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center space-x-2 text-sm">
            <button onClick={() => navigate('/')} className="text-gray-500 hover:text-secondary">
              Home
            </button>
            <ChevronRight className="h-4 w-4 text-gray-400" />
            <span className="text-gray-900 font-medium">{categoryNames[category]}</span>
          </div>
        </div>
      </div>

      {/* Category Header */}
      <div className="bg-gradient-to-r from-secondary-50 to-pink-50 border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            {categoryNames[category]}
          </h1>
          <p className="text-gray-600 text-lg">
            {categoryDescriptions[category]}
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filters and Sort */}
        <div className="bg-white rounded-lg shadow-sm p-4 mb-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex items-center space-x-2">
              <SlidersHorizontal className="h-5 w-5 text-gray-500" />
              <span className="text-sm font-medium text-gray-700">
                {products.length} Products
              </span>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {/* Price Range Filter */}
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-gray-500" />
                <select
                  value={priceRange}
                  onChange={(e) => setPriceRange(e.target.value)}
                  className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
                >
                  <option value="all">All Prices</option>
                  <option value="under-5000">Under ₦5,000</option>
                  <option value="5000-10000">₦5,000 - ₦10,000</option>
                  <option value="10000-20000">₦10,000 - ₦20,000</option>
                  <option value="above-20000">Above ₦20,000</option>
                </select>
              </div>

              {/* Sort By */}
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary text-sm"
              >
                <option value="newest">Newest First</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="name">Name: A to Z</option>
              </select>
            </div>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-secondary"></div>
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 rounded-full mb-4">
              <Filter className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-600 mb-6">
              We couldn't find any products in this category. Check back soon!
            </p>
            <button
              onClick={() => navigate('/products')}
              className="bg-secondary text-white px-6 py-3 rounded-lg hover:bg-secondary-600 transition-colors"
            >
              Browse All Products
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {products.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
}

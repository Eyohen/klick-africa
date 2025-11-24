import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard, Package, ShoppingCart, Users, DollarSign,
  TrendingUp, Settings, Bell, Search, Menu, X, ChevronDown,
  BarChart3, Calendar, AlertCircle, CheckCircle, Clock,
  Eye, Edit, Trash2, Plus, Filter, Download, ArrowUp,
  ArrowDown, MoreVertical, Star, Truck, ArrowRight, Tag, Award
} from 'lucide-react';
import { URL } from '../url';

// Import page components
import DashboardContent from '../components/admin/DashboardContent';
import ProductsContent from '../components/admin/ProductsContent';
import OrdersContent from '../components/admin/OrdersContent';
import CustomersContent from '../components/admin/CustomersContent';
import AnalyticsContent from '../components/admin/AnalyticsContent';
import SettingsContent from '../components/admin/SettingsContent';
import DiscountManagement from '../components/admin/DiscountManagement';
import BrandsManagement from '../components/admin/BrandsManagement';
import DeliveryFeeContent from '../components/admin/DeliveryFeeContent'; 

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dashboardData, setDashboardData] = useState(null);
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [users, setUsers] = useState([]);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);
  const [deliveryFees, setDeliveryFees] = useState([]);

  const getAuthToken = () => {
    return localStorage.getItem('token');
  };

  const getFetchOptions = (method = 'GET', body = null) => {
    const options = {
      method,
      headers: {
        'Authorization': `Bearer ${getAuthToken()}`,
        'Content-Type': 'application/json'
      }
    };

    if (body) {
      options.body = JSON.stringify(body);
    }

    return options;
  };

  //  const fetchBrands = async () => {
  //   try {
  //     const response = await fetch(`${URL}/api/brands?includeInactive=true`, getFetchOptions());
  //     if (response.ok) {
  //       const data = await response.json();
  //       setBrands(data.brands || []);
  //     }
  //   } catch (error) {
  //     console.error('Error fetching brands:', error);
  //   }
  // };
  const fetchBrands = async () => {
    try {
      const response = await fetch(`${URL}/api/brands?includeInactive=true`, getFetchOptions());
      if (response.ok) {
        const data = await response.json();
        console.log('Brands data:', data); // Debug log
        setBrands(data.brands || []);
      } else {
        console.error('Failed to fetch brands:', response.status);
      }
    } catch (error) {
      console.error('Error fetching brands:', error);
    }
  };

  const fetchDeliveryFees = async () => {
    try {
      const response = await fetch(`${URL}/api/delivery-fees?limit=100`, getFetchOptions());
      if (response.ok) {
        const data = await response.json();
        console.log('Delivery Fees data:', data);
        setDeliveryFees(data.deliveryFees || []);
      } else {
        console.error('Failed to fetch delivery fees:', response.status);
      }
    } catch (error) {
      console.error('Error fetching delivery fees:', error);
    }
  };

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${URL}/api/analytics/dashboard`, getFetchOptions());
      if (response.ok) {
        const data = await response.json();
        setDashboardData(data);
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  // const fetchProducts = async () => {
  //   try {
  //     const response = await fetch(`${URL}/api/products?limit=50`, getFetchOptions());
  //     if (response.ok) {
  //       const data = await response.json();
  //       setProducts(data.products || []);
  //     }
  //   } catch (error) {
  //     console.error('Error fetching products:', error);
  //   }
  // };
  const fetchProducts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${URL}/api/products?limit=100`, getFetchOptions());
      if (response.ok) {
        const data = await response.json();
        console.log('Products data:', data); // Debug log
        setProducts(data.products || []);
      } else {
        console.error('Failed to fetch products:', response.status);
      }
    } catch (error) {
      console.error('Error fetching products:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      // Use the correct admin endpoint
      console.log('Fetching all orders from:', `${URL}/api/orders/admin/all?limit=50`);
      const response = await fetch(`${URL}/api/orders/admin/all?limit=50`, getFetchOptions());
      console.log('Admin orders response status:', response.status);

      if (response.ok) {
        const data = await response.json();
        console.log('Orders data received:', data);
        console.log('Number of orders:', data.orders?.length || 0);
        setOrders(data.orders || []);
      } else {
        const errorData = await response.json().catch(() => ({}));
        console.error('Failed to fetch orders:', response.status, errorData);
        alert(`Failed to fetch orders: ${errorData.message || 'Unknown error'}`);
        setOrders([]);
      }
    } catch (error) {
      console.error('Error fetching orders:', error);
      alert('Error fetching orders. Check console for details.');
      setOrders([]);
    }
  };

  const fetchUsers = async () => {
    try {
      const response = await fetch(`${URL}/api/user/readall`, getFetchOptions());
      if (response.ok) {
        const data = await response.json();
        setUsers(data.users || []);
      }
    } catch (error) {
      console.error('Error fetching users:', error);
      setUsers([]);
    }
  };

  // const fetchCategories = async () => {
  //   try {
  //     const response = await fetch(`${URL}/api/categories`, getFetchOptions());
  //     if (response.ok) {
  //       const data = await response.json();
  //       setCategories(data.categories || []);
  //     }
  //   } catch (error) {
  //     console.error('Error fetching categories:', error);
  //   }
  // };
   const fetchCategories = async () => {
    try {
      const response = await fetch(`${URL}/api/categories`, getFetchOptions());
      if (response.ok) {
        const data = await response.json();
        console.log('Categories data:', data); // Debug log
        setCategories(data.categories || []);
      } else {
        console.error('Failed to fetch categories:', response.status);
      }
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };


  useEffect(() => {
    fetchDashboardData();
    fetchProducts();
    fetchOrders();
    fetchUsers();
    fetchCategories();
    fetchBrands();
  }, []);

  useEffect(() => {
    switch (activeTab) {
      case 'dashboard':
        fetchDashboardData();
        break;
      case 'products':
        fetchProducts();
        fetchCategories();
        fetchBrands(); // Fetch brands when products tab is active
        break;
      case 'orders':
        fetchOrders();
        break;
      case 'customers':
        fetchUsers();
        break;
      case 'brands':
        fetchBrands();
        break;
      case 'deliveryFees':
        fetchDeliveryFees();
        break;
      default:
        break;
    }
  }, [activeTab]);

  const navigationItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'customers', label: 'Customers', icon: Users },
    { id: 'brands', label: 'Brands', icon: Award },
    { id: 'deliveryFees', label: 'Delivery Fee', icon: Truck },
    { id: 'discounts', label: 'Discounts', icon: Tag },
    { id: 'analytics', label: 'Analytics', icon: BarChart3 },
   
  ];

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case 'delivered': return 'bg-green-100 text-green-800';
      case 'shipped': return 'bg-blue-100 text-blue-800';
      case 'processing': return 'bg-yellow-100 text-yellow-800';
      case 'pending': return 'bg-gray-100 text-gray-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const renderContent = () => {
    const commonProps = {
      getFetchOptions,
      getStatusColor
    };

    switch (activeTab) {
      case 'dashboard':
        return <DashboardContent
          data={dashboardData}
          loading={loading}
          products={products}
          {...commonProps}
        />;
      case 'products':
        return <ProductsContent
          products={products}
          categories={categories}
           brands={brands} 
          fetchProducts={fetchProducts}
          {...commonProps}
        />;
      case 'orders':
        return <OrdersContent
          orders={orders}
          fetchOrders={fetchOrders}
          {...commonProps}
        />;
      case 'customers':
        return <CustomersContent
          users={users}
          fetchUsers={fetchUsers}
          {...commonProps}
        />;
      case 'brands':
        return <BrandsManagement {...commonProps} />;
      case 'deliveryFees':
        return <DeliveryFeeContent
          deliveryFees={deliveryFees}
          fetchDeliveryFees={fetchDeliveryFees}
          {...commonProps}
        />;
      case 'discounts':
        return <DiscountManagement {...commonProps} />;
      case 'analytics':
        return <AnalyticsContent
          data={dashboardData}
          {...commonProps}
        />;
      case 'settings':
        return <SettingsContent {...commonProps} />;
      default:
        return <DashboardContent
          data={dashboardData}
          loading={loading}
          products={products}
          {...commonProps}
        />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white border-b border-gray-200 fixed top-0 left-0 right-0 z-50">
        <div className="flex items-center justify-between h-16 px-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-gray-100"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div className="flex items-center space-x-2">
              <div className="bg-[#FF2E51] text-white px-3 py-2 rounded-lg font-bold text-xl">
                Klick Africa
              </div>
              <span className="text-sm text-gray-600 font-medium">Admin</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="relative hidden md:block">
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-64 focus:outline-none focus:ring-2 focus:ring-[#FF2E51]"
              />
              <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
            </div>

            <button className="relative p-2 rounded-lg hover:bg-gray-100">
              <Bell className="h-5 w-5 text-gray-600" />
              <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100"
              >
                <div className="h-8 w-8 bg-[#FF2E51] rounded-full flex items-center justify-center text-white font-medium">
                  A
                </div>
                <ChevronDown className="h-4 w-4 text-gray-600" />
              </button>

              {showUserMenu && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-1">
                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Profile</button>
                  <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100">Settings</button>
                  <div className="my-1 border-t border-gray-200"></div>
                  <button
                    onClick={() => {
                      localStorage.removeItem('token');
                      localStorage.removeItem('user');
                      window.location.href = '/login';
                    }}
                    className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                  >
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </nav>

      <div className="flex pt-16">
        <aside className={`${sidebarOpen ? 'w-64' : 'w-16'} bg-white border-r border-gray-200 min-h-screen transition-all duration-300 fixed left-0 top-16 bottom-0 overflow-y-auto`}>
          <nav className="p-4 space-y-1">
            {navigationItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${activeTab === item.id
                  ? 'bg-pink-50 text-[#E6294A]'
                  : 'text-gray-600 hover:bg-gray-50'
                  }`}
              >
                <item.icon className="h-5 w-5 flex-shrink-0" />
                {sidebarOpen && <span className="font-medium">{item.label}</span>}
              </button>
            ))}
          </nav>
        </aside>

        <main className={`flex-1 ${sidebarOpen ? 'ml-64' : 'ml-16'} transition-all duration-300`}>
          <div className="p-6">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}
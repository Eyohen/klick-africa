import { Link } from 'react-router-dom';
import { Heart, Mail, Phone, MapPin } from 'lucide-react';
import logo from '../assets/logo.jpg';


function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <img src={logo} className='w-12 h-12 rounded-md' alt="KlickAfrica Logo" />
              <div>
                <h3 className="text-xl font-bold text-[#FF2E51]">KlickAfrica</h3>
                <p className="text-xs italic text-gray-400">For moms by moms</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm">
              Your trusted online store for baby essentials, toys, books, and more. Quality products curated by moms who care.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h3 className="text-lg font-bold mb-4">Shop</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/category/diapers" className="text-gray-400 hover:text-[#FF2E51] transition-colors">
                  Diapers
                </Link>
              </li>
              <li>
                <Link to="/category/feeding" className="text-gray-400 hover:text-[#FF2E51] transition-colors">
                  Feeding
                </Link>
              </li>
              <li>
                <Link to="/category/playtime-toys" className="text-gray-400 hover:text-[#FF2E51] transition-colors">
                  Toys
                </Link>
              </li>
              <li>
                <Link to="/category/books" className="text-gray-400 hover:text-[#FF2E51] transition-colors">
                  Books
                </Link>
              </li>
              <li>
                <Link to="/sales" className="text-gray-400 hover:text-[#FF2E51] transition-colors">
                  Sales & Offers
                </Link>
              </li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li>
                <Link to="/" className="text-gray-400 hover:text-[#FF2E51] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-gray-400 hover:text-[#FF2E51] transition-colors">
                  All Products
                </Link>
              </li>
              <li>
                <Link to="/blogs" className="text-gray-400 hover:text-[#FF2E51] transition-colors">
                  Parenting Blog
                </Link>
              </li>
              <li>
                <Link to="/cart" className="text-gray-400 hover:text-[#FF2E51] transition-colors">
                  Cart
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold mb-4">Contact Us</h3>
            <address className="text-gray-400 not-italic text-sm space-y-2">
              <p className="flex items-center space-x-2">
                <MapPin className="h-4 w-4 text-[#FF2E51]" />
                <span>Lagos, Nigeria</span>
              </p>
              <p className="flex items-center space-x-2">
                <Mail className="h-4 w-4 text-[#FF2E51]" />
                <span>hello@klickafrica.com</span>
              </p>
              <p className="flex items-center space-x-2">
                <Phone className="h-4 w-4 text-[#FF2E51]" />
                <span>+234 XXX XXX XXXX</span>
              </p>
            </address>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <div className="flex items-center justify-center space-x-2 mb-2">
            <Heart className="h-4 w-4 text-[#FF2E51]" />
            <p className="text-gray-400 text-sm">Made with love for moms and their little ones</p>
          </div>
          <p className="text-gray-500 text-sm">&copy; {currentYear} KlickAfrica. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
import React from 'react';
import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="bg-[#E8F9FF] shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            {/* Logo placeholder */}
            <div className="w-12 h-12 bg-[#C5BAFF] rounded-full flex items-center justify-center">
              <Heart className="text-white" />
            </div>
            <span className="ml-2 text-xl font-semibold">MediGuide</span>
          </div>
          
          <div className="flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-[#C5BAFF] transition-colors">
              Home
            </Link>
            <Link to="/diseases" className="text-gray-700 hover:text-[#C5BAFF] transition-colors">
              Diseases
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-[#C5BAFF] transition-colors">
              About Us
            </Link>
            <Link to="/contact" className="text-gray-700 hover:text-[#C5BAFF] transition-colors">
              Contact Us
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
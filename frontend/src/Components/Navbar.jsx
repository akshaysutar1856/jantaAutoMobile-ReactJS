import React, { useState } from "react";
import { Link } from "react-router-dom";
import {
  HiMagnifyingGlass,
  HiBell,
  HiUserCircle,
  HiBars3,
  HiXMark,
  HiUserPlus,
  HiArrowRightEndOnRectangle,
} from "react-icons/hi2";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-end h-16">
          {/* Logo Section */}

          {/* Desktop Navigation */}

          {/* Desktop Icons */}
          <div className="hidden md:flex items-center space-x-4 ">
            <button className="text-gray-600 hover:text-indigo-600 transition p-1">
              <HiMagnifyingGlass className="h-6 w-6" />
            </button>
            <Link
              to={"/notifictions"}
              className="text-gray-600 hover:text-indigo-600 transition p-1 relative"
            >
              <HiBell className="h-6 w-6" />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                0
              </span>
            </Link>
            <Link
              to="/profile"
              className="text-gray-600 hover:text-indigo-600 transition p-1"
            >
              <HiUserCircle className="h-6 w-6" />
            </Link>

            <Link
              to="/login"
              className="text-gray-600 hover:text-indigo-600 transition p-1"
            >
              <HiArrowRightEndOnRectangle className="h-6 w-6" />
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <div className="-mr-2 flex md:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {!isMobileMenuOpen ? (
                <HiBars3 className="block h-6 w-6" />
              ) : (
                <HiXMark className="block h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link
              to="/"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50"
            >
              Home
            </Link>
            <Link
              to="/shop"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50"
            >
              Shop
            </Link>
            <Link
              to="/categories"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50"
            >
              Categories
            </Link>
            <Link
              to="/contact"
              className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-indigo-600 hover:bg-gray-50"
            >
              Contact
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

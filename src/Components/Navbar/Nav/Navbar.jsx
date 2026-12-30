import React, { useState, useEffect } from "react";
import {
  Search,
  Ruler,
  User,
  ShoppingCart,
  X,
  Menu,
  House,
  Package,
  Info,
} from "lucide-react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";
import SearchButton from "../SearchBar/SearchBar";
import LoginButton from "../Login/LoginButton";
import { getCurrentUser } from "../Login/Authentication/UserUtility";

const Navbar = ({ cartCount, onCartClick, onMeasurementsClick }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSmallScreen, setIsSmallScreen] = useState(window.innerWidth <= 650);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState("");

  useEffect(() => {
    const handleResize = () => {
      setIsSmallScreen(window.innerWidth <= 650);
    };
    window.addEventListener("resize", handleResize);

    // Check user authentication status on component mount
    const checkUser = () => {
      const user = getCurrentUser();
      if (user) {
        setIsLoggedIn(true);
        setUserName(user.firstName);
      } else {
        setIsLoggedIn(false);
        setUserName("");
      }
    };

    checkUser();

    // Listen for login/logout events
    const handleLoginEvent = () => {
      const user = getCurrentUser();
      if (user) {
        setIsLoggedIn(true);
        setUserName(user.firstName);
      }
    };

    const handleLogoutEvent = () => {
      setIsLoggedIn(false);
      setUserName("");
    };

    window.addEventListener("userLogin", handleLoginEvent);
    window.addEventListener("userLogout", handleLogoutEvent);

    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("userLogin", handleLoginEvent);
      window.removeEventListener("userLogout", handleLogoutEvent);
    };
  }, []);

  return (
    <>
      <div className="nav-justt">
        <nav className="bg-gray-200 shadow-lg sticky z-50 rounded-4xl nav-just">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <div className="flex items-center">
                <h1 className="text-2xl font-bold hover:transition-all cursor-pointer header">
                  <NavLink
                    to="/"
                    className={({ isActive }) =>
                      `text-gray-600 hover:text-blue-600 transition-colors nav-ul flex items-center ${
                        isActive ? "text-blue-600 font-bold" : ""
                      }`
                    }
                  >
                    Marc_02
                  </NavLink>
                </h1>
              </div>
              <div className="hidden md:flex items-center space-x-8">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `text-gray-600 hover:text-blue-600 transition-colors nav-ul flex items-center ${
                      isActive ? "text-blue-600 font-bold" : ""
                    }`
                  }
                >
                  Home
                </NavLink>
                <NavLink
                  to="/products"
                  className={({ isActive }) =>
                    `nav-ul transition-colors flex items-center ${
                      isActive ? "text-blue-600 font-bold" : ""
                    }`
                  }
                >
                  Products
                </NavLink>
                <NavLink
                  to="/custom"
                  className={({ isActive }) =>
                    `nav-ul transition-colors flex items-center ${
                      isActive ? "text-blue-600 font-bold" : ""
                    }`
                  }
                >
                  Custom Fit
                </NavLink>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `nav-ul transition-colors flex items-center ${
                      isActive ? "text-blue-600 font-bold" : ""
                    }`
                  }
                >
                  About Us
                </NavLink>
              </div>
              <div className="flex items-center space-x-4">
                <button>
                  {isSmallScreen ? (
                    ""
                  ) : (
                    <SearchButton className="flex gap-1 hide-at-650" />
                  )}
                </button>
                <button onClick={onMeasurementsClick}>
                  {isSmallScreen ? (
                    <SearchButton className="flex gap-1 show-at-650" />
                  ) : (
                    <Ruler size={20} className="hide-at-650 button-icon" />
                  )}
                </button>
                <LoginButton
                  isLoggedIn={isLoggedIn}
                  userName={userName}
                  setIsLoggedIn={setIsLoggedIn}
                  setUserName={setUserName}
                />
                <button
                  onClick={onCartClick}
                  className="relative p-2 button-icon transition-colors"
                >
                  <ShoppingCart size={20} />
                  {cartCount > 0 && (
                    <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {cartCount}
                    </span>
                  )}
                </button>
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="md:hidden p-2 text-gray-700"
                >
                  {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
                </button>
              </div>
            </div>
          </div>
          {isMenuOpen && (
            <div className="md:hidden bg-white border-t rounded-2xl mt-2">
              <div className="px-2 pt-2 pb-3 space-y-1">
                <NavLink
                  to="/"
                  className={({ isActive }) =>
                    `px-3 py-2 text-gray-700 hover:text-blue-600 flex items-center ${
                      isActive ? "text-blue-600 font-bold" : ""
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  <House className="mr-1" size={16} />
                  Home
                </NavLink>
                <NavLink
                  to="/products"
                  className={({ isActive }) =>
                    `px-3 py-2 text-gray-700 hover:text-blue-600 flex items-center ${
                      isActive ? "text-blue-600 font-bold" : ""
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Package className="mr-1" size={16} />
                  Products
                </NavLink>
                <NavLink
                  to="/custom"
                  className={({ isActive }) =>
                    `px-3 py-2 text-gray-700 hover:text-blue-600 flex items-center ${
                      isActive ? "text-blue-600 font-bold" : ""
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Ruler className="mr-1" size={16} />
                  Custom Fit
                </NavLink>
                <NavLink
                  to="/about"
                  className={({ isActive }) =>
                    `px-3 py-2 text-gray-700 hover:text-blue-600 flex items-center ${
                      isActive ? "text-blue-600 font-bold" : ""
                    }`
                  }
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Info className="mr-1" size={16} />
                  About Us
                </NavLink>
              </div>
            </div>
          )}
        </nav>
      </div>
    </>
  );
};

export default Navbar;

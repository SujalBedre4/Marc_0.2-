import React, { useState } from "react";
import { User } from "lucide-react";
import "./LoginButton.css"; // Import the CSS file
import { NavLink } from "react-router-dom";

const LoginButton = () => {
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  return (
    <div className="relative">
      <button
        className="flex items-center gap-2 p-2 text-gray-700 hover:text-gray-900 transition-colors button-icon"
        onClick={toggleDropdown}
      >
        <User size={20} />
        <span className="text-sm font-medium hidden md:inline">Login</span>
      </button>
      {isDropdownVisible && (
        <div className="absolute left-1 mt-4 w-48 bg-white rounded-md overflow-hidden shadow-2xl z-10 ">
          <div className="py-1">
            {/* Login and Signup buttons */}
            <div className="try flex place-content-center m-1 mobile">
              <button className="flex place-content-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:rounded-2xl login">
                <span className="font-bold">
                  <NavLink to="/login">Log In</NavLink>
                </span>
              </button>
              <span className="line"></span>
              <button className="flex place-content-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:rounded-2xl signup">
                <span className="font-bold">Sign Up</span>
              </button>
            </div>
            {/* Additional buttons */}
            <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:rounded-2xl">
              My Profile
            </button>
            <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:rounded-2xl">
              Orders
            </button>
            <button className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:rounded-2xl">
              Wishlist
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginButton;

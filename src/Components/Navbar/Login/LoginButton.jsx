import React, { useState, useEffect, useRef } from "react";
import { User } from "lucide-react";
import "./LoginButton.css";
import { NavLink, useNavigate } from "react-router-dom";

const LoginButton = ({ isLoggedIn, userName, setIsLoggedIn, setUserName }) => {
  const [isDropdownVisible, setIsDropdownVisible] = useState(false);
  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  // Compute display first name (proper-cased) from props or localStorage
  const getDisplayFirstName = () => {
    // Prefer prop from parent (Navbar) when available
    let first = userName || "";
    if (!first) {
      try {
        const raw = localStorage.getItem("user");
        if (raw) {
          const u = JSON.parse(raw);
          first = u?.firstName || (u?.name ? String(u.name).split(/\s+/)[0] : "");
        }
      } catch (e) {
        // ignore JSON parse errors
      }
    }
    const properCase = (s) =>
      s ? s.charAt(0).toUpperCase() + s.slice(1).toLowerCase() : "";
    return properCase(first);
  };

  const displayFirstName = getDisplayFirstName();

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsDropdownVisible(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = () => {
    setIsDropdownVisible(!isDropdownVisible);
  };

  const handleLogout = () => {
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setUserName("");
    setIsDropdownVisible(false);
    navigate("/");
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        className="flex items-center gap-2 p-2 text-gray-700 hover:text-gray-900 transition-colors button-icon"
        onClick={toggleDropdown}
      >
        <User size={20} />
        {isLoggedIn ? (
          <span className="text-sm font-medium hidden md:inline">
            {displayFirstName}
          </span>
        ) : (
          <span className="text-sm font-medium hidden md:inline">Login</span>
        )}
      </button>

      {isDropdownVisible && (
        <div className="absolute left-1 mt-4 w-48 bg-white rounded-md overflow-hidden shadow-2xl z-10">
          <div className="py-1">
            {isLoggedIn ? (
              <>
                <button
                  onClick={() => {
                    navigate("/profile");
                    setIsDropdownVisible(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:rounded-2xl"
                >
                  My Profile
                </button>
                <button
                  onClick={() => {
                    navigate("/orders");
                    setIsDropdownVisible(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:rounded-2xl"
                >
                  Orders
                </button>
                <button
                  onClick={() => {
                    navigate("/wishlist");
                    setIsDropdownVisible(false);
                  }}
                  className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:rounded-2xl"
                >
                  Wishlist
                </button>
                <button
                  onClick={handleLogout}
                  className="block w-full text-left px-4 py-2 text-sm text-red-500 hover:bg-gray-100 hover:rounded-2xl"
                >
                  Logout
                </button>
              </>
            ) : (
              <div className="try flex place-content-center m-1 mobile">
                <button
                  onClick={() => setIsDropdownVisible(false)}
                  className="flex place-content-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:rounded-2xl login"
                >
                  <span className="font-bold">
                    <NavLink to="/login">Log In</NavLink>
                  </span>
                </button>
                <span className="line"></span>
                <button
                  onClick={() => setIsDropdownVisible(false)}
                  className="flex place-content-center w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 hover:rounded-2xl signup"
                >
                  <span className="font-bold">
                    <NavLink to="/signup">Sign Up</NavLink>
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginButton;

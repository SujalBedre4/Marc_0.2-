import React, { useState } from "react";
import { Search, X } from "lucide-react";
import "./SearchBar.css";

const SearchButton = () => {
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  const toggleSearch = () => {
    setIsSearchVisible(!isSearchVisible);
  };

  return (
    <>
      <div className="search-container">
        <button
          onClick={toggleSearch}
          className="p-4 text-gray-700 hover:text-gray-900 transition-colors"
          aria-label="Search"
        >
          <Search size={20} />
        </button>
      </div>

      {isSearchVisible && (
        <>
          <div 
            className="search-backdrop"
            onClick={toggleSearch}
          />
          <div className="search-dropdown">
            <div className="search-dropdown-content">
              <Search size={20} className="search-icon" />
              <input
                type="text"
                placeholder="Search products..."
                className="search-input"
                autoFocus
              />
              <button
                onClick={toggleSearch}
                className="search-close-btn"
                aria-label="Close search"
              >
                <X size={20} />
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
};

export default SearchButton;

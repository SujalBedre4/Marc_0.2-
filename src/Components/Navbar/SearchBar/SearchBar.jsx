import React, { useState } from "react";
import { Search, X } from "lucide-react";
import "./SearchBar.css";

const SearchButton = () => {
  const [isSearchVisible, setIsSearchVisible] = useState(false);

  const toggleSearch = () => {
    setIsSearchVisible(!isSearchVisible);
  };

  return (
    <div className="search-container">
      <button
        onClick={toggleSearch}
        className="p-2 text-gray-700 hover:text-gray-900 transition-colors"
      >
        <Search size={20} />
      </button>
      {isSearchVisible && (
        <div className={`search-input-container ${isSearchVisible ? 'visible' : ''}`}>
          <input
            type="text"
            placeholder="Search..."
            className="px-3 py-1 border-none outline-none bg-transparent w-full"
          />
          <button
            onClick={toggleSearch}
            className="p-2 text-gray-700 hover:text-gray-900 transition-colors"
          >
            <X size={20} />
          </button>
        </div>
      )}
    </div>
  );
};

export default SearchButton;

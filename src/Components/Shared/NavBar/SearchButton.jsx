import React from "react";

function SearchButton({ toggleSearch }) {
  return (
    <div className="flex gap-1">
      <div className="search-container">
        <button
          onClick={toggleSearch}
          className="p-4 text-gray-700 hover:text-gray-900 transition-colors"
          aria-label="Search"
        >
          {/* SVG or Icon for search */}
        </button>
      </div>
    </div>
  );
}

export default SearchButton;
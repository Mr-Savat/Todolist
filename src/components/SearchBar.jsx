import React from 'react';

const SearchBar = ({ setSearchText }) => {
  return (
    <div className="mb-6">
      <input 
        type="text" 
        placeholder="Search..." 
        onChange={(e) => setSearchText(e.target.value)}
             className="w-full md:w-1/2 px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  );
};

export default SearchBar;


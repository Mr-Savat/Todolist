import React from 'react';

const SearchBar = ({ setSearchText }) => {
  return (
    <div style={{ marginBottom: '20px' }}>
      <input 
        type="text" 
        placeholder="Search..." 
        onChange={(e) => setSearchText(e.target.value)}
        style={{ padding: '5px', width: '50%' }}
      />
    </div>
  );
};

export default SearchBar;


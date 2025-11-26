import React from 'react';
import './Filterbar.css';

const Filterbar = ({ onFilter }) => {
  return (
    <div className="filterbar">
      <select onChange={e => onFilter(e.target.value)}>
        <option value="">All Categories</option>
        <option value="furniture">Furniture</option>
        <option value="decor">Decor</option>
        <option value="lighting">Lighting</option>
      </select>
      <input
        type="text"
        placeholder="Search products..."
        onChange={e => onFilter(e.target.value)}
      />
    </div>
  );
};

export default Filterbar;

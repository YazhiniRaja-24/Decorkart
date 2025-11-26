import React from 'react';
import './Wishlist.css';

const Wishlist = ({ items, onRemove }) => {
  return (
    <div className="wishlist">
      <h2>My Wishlist</h2>
      {items.length === 0 ? (
        <p>No items in wishlist.</p>
      ) : (
        <ul>
          {items.map(item => (
            <li key={item.id}>
              <img src={item.image} alt={item.title} />
              <div>
                <h4>{item.title}</h4>
                <p>₹{item.price}</p>
              </div>
              <button onClick={() => onRemove(item.id)}>Remove</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Wishlist;

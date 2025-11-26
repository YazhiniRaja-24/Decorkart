


import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { WishlistContext } from "../context/WishlistContext";
import { FaShoppingCart, FaTrash, FaStar } from "react-icons/fa";
import "./Wishlist.css";

const WishlistPage = () => {
  const { wishlist, toggleWishlist } = useContext(WishlistContext);
  const { addToCart } = useContext(CartContext);

  return (
    <div className="wishlist-page">
      <h2 className="wishlist-title">My Wishlist</h2>

      {wishlist.length === 0 ? (
        <p className="empty-text">Your wishlist is empty.</p>
      ) : (
        <div className="wishlist-grid">
          {wishlist.map((item) => (
            <div key={item.id} className="wishlist-card">
              <img src={item.image} alt={item.name} className="wishlist-img" />
              <h3 className="wishlist-name">{item.name}</h3>
              <p className="price">₹{item.price}</p>

              {/* ✅ Rating section */}
              <div className="rating">
                <FaStar className="star" />
                <FaStar className="star" />
                <FaStar className="star" />
                <FaStar className="star" />
                <FaStar className="star inactive" />
                <span className="rating-text">(4.0)</span>
              </div>

              <div className="wishlist-actions">
                {/* ✅ Add to Cart */}
                <button
                  className="btn-cart"
                  onClick={() => addToCart(item)}
                >
                  <FaShoppingCart /> Add to Cart
                </button>

                {/* ✅ Remove from Wishlist */}
                <button
                  className="btn-remove"
                  onClick={() => toggleWishlist(item)}
                >
                  <FaTrash /> Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishlistPage;

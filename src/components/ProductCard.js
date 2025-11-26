import React, { useContext } from "react";
import { WishlistContext } from "../context/WishlistContext";
import { CartContext } from "../context/CartContext";
import { FaHeart, FaRegHeart, FaShoppingCart } from "react-icons/fa";
import "./ProductCard.css";

const ProductCard = ({ product }) => {
  const { wishlist, toggleWishlist } = useContext(WishlistContext);
  const { cart, addToCart } = useContext(CartContext);

  if (!product) return null;

  const isInWishlist = wishlist?.some((item) => item?.id === product.id);
  const isInCart = cart?.some((item) => item?.id === product.id);

  return (
    <div className="product-card">
      <img
        src={product.image || ""}
        alt={product.name || "Product"}
        className="product-img"
      />
      <div className="product-info">
        <h3 className="product-name">{product.name || "Unnamed Product"}</h3>
        <p className="product-price">₹{product.price || 0}</p>
        <p className="product-rating">Rating: {product.rating || 0}⭐</p>
      </div>
      <div className="product-icons">
        <button
          className="wishlist-btn"
          onClick={() => toggleWishlist(product)}
        >
          {isInWishlist ? <FaHeart color="red" /> : <FaRegHeart />}
        </button>
        <button
          className="cart-btn"
          onClick={() => addToCart(product)}
        >
          <FaShoppingCart color={isInCart ? "green" : "#444"} />
        </button>
      </div>
    </div>
  );
};

export default ProductCard;

// import React from "react";
// import { useParams } from "react-router-dom";
// import "./Product.css";

// const sampleProducts = {
//   p1: {
//     name: "Elegant Sofa",
//     price: "₹25,999",
//     description:
//       "This elegant sofa combines modern design with ultimate comfort. Perfect for any living room.",
//     image: "https://your-decorkart-image.com/sofa1.jpg",
//   },
//   p2: {
//     name: "Modern Lamp",
//     price: "₹4,999",
//     description:
//       "A sleek and modern lamp to brighten up your living space with style.",
//     image: "https://your-decorkart-image.com/lamp1.jpg",
//   },
//   p3: {
//     name: "Designer Wall Art",
//     price: "₹7,499",
//     description:
//       "Transform your walls with this exclusive designer wall art piece.",
//     image: "https://your-decorkart-image.com/wallart.jpg",
//   },
// };

// const Product = () => {
//   const { id } = useParams();
//   const product = sampleProducts[id];

//   if (!product) {
//     return (
//       <div className="product-not-found">
//         <h2>Product Not Found</h2>
//         <p>Sorry, this product is not available.</p>
//       </div>
//     );
//   }

//   return (
//     <div className="product-detail">
//       <div className="product-image">
//         <img src={product.image} alt={product.name} />
//       </div>

//       <div className="product-info">
//         <h1>{product.name}</h1>
//         <p className="price">{product.price}</p>
//         <p>{product.description}</p>
//         <button className="btn-primary">Add to Cart</button>
//       </div>
//     </div>
//   );
// };

// export default Product;
import React, { useContext } from "react";
import { useParams } from "react-router-dom";
import { CartContext } from "../context/CartContext";
import "./Product.css";

const sampleProducts = {
  p1: { name: "Elegant Sofa", price: "₹25999", description: "Modern luxury sofa.", image: "https://your-decorkart-image.com/sofa1.jpg" },
  p2: { name: "Modern Lamp", price: "₹4999", description: "Sleek and stylish lamp.", image: "https://your-decorkart-image.com/lamp1.jpg" },
  p3: { name: "Designer Wall Art", price: "₹7499", description: "Exclusive wall art piece.", image: "https://your-decorkart-image.com/wallart.jpg" },
};

const Product = () => {
  const { id } = useParams();
  const product = sampleProducts[id];
  const { addToCart } = useContext(CartContext);

  if (!product) return <h2>Product Not Found</h2>;

  return (
    <div className="product-detail">
      <div className="product-image">
        <img src={product.image} alt={product.name} />
      </div>

      <div className="product-info">
        <h1>{product.name}</h1>
        <p className="price">{product.price}</p>
        <p>{product.description}</p>
        <button
          className="btn-primary"
          onClick={() =>
            addToCart({
              id,
              name: product.name,
              price: product.price,
              image: product.image,
            })
          }
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default Product;

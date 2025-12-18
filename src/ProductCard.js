import React from 'react';
import './ProductCard.css'; // for styling

const ProductCard = ({ product }) => {
  return (
   
   
    <div className="card">
    
      <img src={product.image} alt={product.title} className="card-img" />
      <div className="card-body">
        <div className="rating">
          ⭐ {product.rating} ({product.reviews.toLocaleString()})
        </div>
        <h3>{product.title}</h3>
        <ul className="features">
          {product.features.map((feat, i) => (
            <li key={i}>✔ {feat}</li>
          ))}
        </ul>
        <div className="price">
          <span className="current">₹{product.price}</span>
          <span className="old">₹{product.oldPrice}</span>
          <span className="discount">40% OFF</span>
        </div>
        <button className="shop-btn">Shop Now</button>
      </div>
    </div>
  
   
   
  );
};

export default ProductCard;

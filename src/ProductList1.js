import React from 'react';
import ProductCard1 from './ProductCard1';
import Img7 from './Img7.png';
import Img8 from './Img8.png';
import Img9 from './Img9.png';

const products = [
  {
    title: "Emma Memory Foam Pillow",
    image: Img7,
    rating: 4.7,
    reviews: (12,987),
    features: [
      "Flexible comfort with Back Support",
      "Gel memory Foam Update",
      "1-year Replacement Warrenty"
    ],
    price: 1399,
    oldPrice: 3000,
  },
  {
    title: "Emma Hybrid Pillow",
    image: Img8,
    rating: 4.6,
    reviews: (27,256),
    features: [
      "Diamond Degree foam cools and support",
      "100% Gel memory foam comfort",
      "3-year Replacement Warrenty"
    ],
    price: 2499,
    oldPrice: 4000,
  },
  {
    title: "Emma Matters Protector",
    image: Img9,
    rating: 4.5,
    reviews: (39,112),
    features: [
      "100% Waterproof and spill-proof sheild",
      "DryGaurd ES-8 Grade Liquid Barrier",
      "Guards Against Dust and Mites"
    ],
    price: 1499,
    oldPrice: 2098,
  }
];

const ProductList = () => {
  return (
    <div className="product-list">
      {products.map((p, i) => (
        <ProductCard1 product={p} key={i} />
      ))}
    </div>
  );
};

export default ProductList;

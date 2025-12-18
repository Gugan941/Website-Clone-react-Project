import React from 'react';
import ProductCard from './ProductCard';
import Img1 from './Img1.png';
import Img2 from './Img2.png';
import Img3 from './Img3.png';

const products = [
  {
    title: "Emma Hybrid Mattress",
    image: Img1,
    rating: 4.8,
    reviews: 63677,
    features: [
      "Hybrid Airgocell® foam + AeroFlex® springs",
      "Orthopedic Support for Back Relief",
      "Enhanced Airflow for Cooler Sleep"
    ],
    price: 11099,
    oldPrice: 18498,
  },
  {
    title: "Emma Black Mattress",
    image: Img2,
    rating: 4.6,
    reviews: 24021,
    features: [
      "Firmness Auto-Adjusts to Body Weight",
      "Dual-Layer Foam for Daily Comfort",
      "Orthopedic Support for Long Workdays"
    ],
    price: 6499,
    oldPrice: 10832,
  },
  {
    title: "Emma Original Mattress",
    image: Img3,
    rating: 4.5,
    reviews: 37112,
    features: [
      "Advanced Ortho Foam for Spine Support",
      "HALO® Foam for Pressure Relief",
      "HRX foam which offers back support"
    ],
    price: 8699,
    oldPrice: 14498,
  }
];

const ProductList = () => {
  return (
    <div className="product-list">
      {products.map((p, i) => (
        <ProductCard product={p} key={i} />
      ))}
    </div>
  );
};

export default ProductList;

import React, { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { API } from "../utils/Api";

export default function Product() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  useEffect(() => {
    fetch(`${API}/api/getProducts`)
      .then((res) => res.json())
      .then((data) => {
        const prod = data.find((p) => p._id === id);
        setProduct(prod);
      });
  }, []);
  if (!product) return <p>Product not found</p>;
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow p-6">
        <div className="flex flex-col md:flex-row gap-6">
          <img
            className="w-full md:w-1/2 h-64 object-cover rounded"
            src={product.image}
            alt={product.name}
          />
          <div className="md:flex-1">
            <h2 className="text-2xl font-semibold mb-2 text-gray-900 dark:text-gray-100">
              {product.name}
            </h2>
            <div className="text-xl text-indigo-600 font-bold mb-4">
              ₹{product.price}
            </div>
            <p className="text-gray-700 dark:text-gray-300 mb-4">
              {product.description}
            </p>
            <Link
              to={`/buynow/${product._id}`}
              className="inline-block px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700"
            >
              Buy Now
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

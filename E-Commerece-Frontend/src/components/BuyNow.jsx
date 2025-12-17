import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function BuyNow() {
  const { state: product } = useLocation();
  const navigate = useNavigate();

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#eaf2ff]">
        <p className="text-[#0b1c3d]">Product not found</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#eaf2ff] px-4">
      <div className="w-[500px] max-w-[500px] bg-white rounded-2xl shadow-xl border border-[#d6e4ff] p-8 text-center">
        {/* SUCCESS ICON */}
        <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#d6e4ff] flex items-center justify-center">
          <span className="text-2xl text-[#0057ff]">✓</span>
        </div>

        <h2 className="text-2xl font-semibold text-[#0b1c3d] mb-2">
          Order Placed Successfully
        </h2>

        <p className="text-sm text-[#3b5b8a] mb-6">
          Thank you for your purchase!
        </p>

        {/* PRODUCT CARD */}
        <div className="flex items-center gap-4 bg-[#f5f9ff] rounded-xl p-4 mb-6">
          <div className="w-24 h-24 bg-[#d6e4ff] rounded-lg flex items-center justify-center">
            <img
              src={product.image}
              alt={product.name}
              className="max-w-[200px] max-h-[200px] object-contain"
            />
          </div>

          <div className="text-left">
            <h3 className="font-semibold text-[#0b1c3d]">{product.name}</h3>
            <p className="text-sm text-[#3b5b8a]">₹{product.price}</p>
          </div>
        </div>

        <p className="text-sm text-[#475569] mb-6">{product.description}</p>

        <button
          onClick={() => navigate("/")}
          className="w-full py-3 rounded-lg bg-[#0057ff] text-white font-medium hover:bg-[#003ecb] transition"
        >
          Continue Shopping
        </button>
      </div>
    </div>
  );
}

// components/ProductCard.tsx
"use client";
import React from "react";
import { Product } from "../types";

type Props = {
  product: Product;
  onAdd: (product: Product) => void;
};

export default function ProductCard({ product, onAdd }: Props) {
  return (
    <div style={{
      border: "1px solid #ddd", padding: 12, borderRadius: 8, width: 260
    }}>
      <img src={product.imageUrl ?? `https://via.placeholder.com/300x200?text=${encodeURIComponent(product.name)}`}
           alt={product.name}
           style={{ width: "100%", height: 150, objectFit: "cover", borderRadius: 6 }}/>
      <h3 style={{ margin: "8px 0 4px" }}>{product.name}</h3>
      <p style={{ margin: "0 0 8px", color: "#666", fontSize: 14 }}>{product.description}</p>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <strong>₹{product.price.toFixed(2)}</strong>
        <button onClick={() => onAdd(product)} style={{
          padding: "6px 10px", borderRadius: 6, border: "none", cursor: "pointer"
        }}>
          Add
        </button>
      </div>
    </div>
  );
}

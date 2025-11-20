// app/page.tsx
import React from "react";
import { fetchProducts } from "../utils/api";
import ProductCard from "../components/ProductCard";
import { Product } from "../types";

export default async function HomePage() {
  let products: Product[] = [];
  try {
    products = await fetchProducts();
  } catch (e) {
    console.error(e);
  }

  return (
    <main style={{ padding: 24 }}>
      <header style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h1>Shopping</h1>
        <a href="/basket">Basket</a>
      </header>

      <section style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
        {products.map((p) => (
          <ProductCard key={p.id} product={p} onAdd={(product) => {
            const raw = localStorage.getItem("cart") || "[]";
            const cart = JSON.parse(raw);
            const existing = cart.find((it: any) => it.product.id === product.id);
            if (existing) existing.quantity += 1;
            else cart.push({ product, quantity: 1 });
            localStorage.setItem("cart", JSON.stringify(cart));
            alert(`${product.name} added to basket`);
          }} />
        ))}
      </section>
    </main>
  );
}

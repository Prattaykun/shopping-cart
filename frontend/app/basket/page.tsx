// app/basket/page.tsx
"use client";
import React, { useEffect, useState } from "react";
import { Product } from "../../types";

type CartItem = { product: Product; quantity: number };

export default function BasketPage() {
  const [items, setItems] = useState<CartItem[]>([]);

  useEffect(() => {
    const raw = localStorage.getItem("cart") || "[]";
    setItems(JSON.parse(raw));
  }, []);

  function updateQuantity(index: number, qty: number) {
    const copy = [...items];
    copy[index].quantity = qty;
    setItems(copy);
    localStorage.setItem("cart", JSON.stringify(copy));
  }

  function removeItem(index: number) {
    const copy = [...items];
    copy.splice(index, 1);
    setItems(copy);
    localStorage.setItem("cart", JSON.stringify(copy));
  }

  const total = items.reduce((s, it) => s + it.quantity * it.product.price, 0);

  return (
    <main style={{ padding: 24 }}>
      <header>
        <h1>Your Basket</h1>
        <a href="/">Shop</a> · <a href="/checkout">Checkout</a>
      </header>

      <div style={{ marginTop: 20 }}>
        {items.length === 0 && <p>Basket is empty.</p>}
        {items.map((it, i) => (
          <div key={it.product.id} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 12 }}>
            <img src={it.product.imageUrl} alt={it.product.name} style={{ width: 100, height: 70, objectFit: "cover", borderRadius: 6 }}/>
            <div style={{ flex: 1 }}>
              <strong>{it.product.name}</strong>
              <div>₹{it.product.price.toFixed(2)}</div>
            </div>
            <div>
              <input type="number" value={it.quantity} min={1}
                     onChange={(e) => updateQuantity(i, Math.max(1, Number(e.target.value)))}
                     style={{ width: 60 }}/>
            </div>
            <div>
              <button onClick={() => removeItem(i)}>Remove</button>
            </div>
          </div>
        ))}
      </div>

      <footer style={{ marginTop: 24 }}>
        <h3>Total: ₹{total.toFixed(2)}</h3>
        <a href="/checkout"><button disabled={items.length === 0}>Proceed to Checkout</button></a>
      </footer>
    </main>
  );
}

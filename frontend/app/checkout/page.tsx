// app/checkout/page.tsx
"use client";
import React, { useEffect, useState } from "react";
import { fetchUsers, addToBasket, checkoutAsUser } from "../../utils/api";
import { User } from "../../types";

type CartItem = { product: any; quantity: number };

export default function CheckoutPage() {
  const [items, setItems] = useState<CartItem[]>([]);
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<string>("");
  const [status, setStatus] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const raw = localStorage.getItem("cart") || "[]";
    setItems(JSON.parse(raw));
    fetchUsers().then(setUsers).catch(() => setUsers([]));
  }, []);

  async function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    if (!selectedUser) {
      setStatus("Select a user (simulates checkout as that user)");
      return;
    }
    if (items.length === 0) {
      setStatus("Cart is empty");
      return;
    }

    setBusy(true);
    try {
      // Add each item to user's basket first
      for (const it of items) {
        await addToBasket(selectedUser, it.product.id, it.quantity);
      }
      // Then call checkout endpoint
      const res = await checkoutAsUser(selectedUser);
      console.log("checkout result:", res);
      setStatus("Order placed successfully");
      localStorage.removeItem("cart");
      setItems([]);
    } catch (err: any) {
      console.error(err);
      setStatus(err?.message || "Checkout failed");
    } finally {
      setBusy(false);
    }
  }

  const total = items.reduce((s, it) => s + it.quantity * Number(it.product.price), 0);

  return (
    <main style={{ padding: 24 }}>
      <h1>Checkout</h1>
      <a href="/basket">Back to Basket</a>

      {items.length === 0 && <p>Your basket is empty.</p>}

      <div style={{ marginTop: 12 }}>
        {items.map(it => (
          <div key={it.product.id} style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 8 }}>
            <div style={{ width: 60 }}><img src={it.product.imageUrl} style={{ width: "100%" }} alt=""/></div>
            <div style={{ flex: 1 }}>{it.product.name} × {it.quantity}</div>
            <div>₹{(it.product.price * it.quantity).toFixed(2)}</div>
          </div>
        ))}
      </div>

      <form onSubmit={handleCheckout} style={{ marginTop: 20 }}>
        <div>
          <label>
            Select user:
            <select value={selectedUser} onChange={(e) => setSelectedUser(e.target.value)}>
              <option value="">-- choose user --</option>
              {users.map(u => <option key={u.id} value={String(u.id)}>{`${u.firstName} ${u.lastName} (${u.email})`}</option>)}
            </select>
          </label>
        </div>

        <div style={{ marginTop: 12 }}>
          <strong>Total: ₹{total.toFixed(2)}</strong>
        </div>

        <div style={{ marginTop: 12 }}>
          <button type="submit" disabled={items.length === 0 || busy}>{busy ? "Processing…" : "Place Order"}</button>
        </div>

        {status && <p style={{ marginTop: 12 }}>{status}</p>}
      </form>
    </main>
  );
}

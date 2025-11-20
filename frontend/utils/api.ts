// utils/api.ts
import { Product, User } from "../types";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080/api";


export async function fetchProducts(): Promise<Product[]> {
  // try plain call first
  const plain = await fetch(`${API_BASE}/products`);
  if (!plain.ok) {
    // if plain fails, try an explicit ids call
    return fetchProductsFallback();
  }
  const data = await plain.json();
  if (!Array.isArray(data) || data.length === 0) {
    return fetchProductsFallback();
  }
  return data.map(mapProduct);
}

async function fetchProductsFallback(): Promise<Product[]> {
  const tryIds = "1,2,3";
  const res = await fetch(`${API_BASE}/products?ids=${tryIds}`);
  if (!res.ok) throw new Error("Failed to fetch products (fallback)");
  const data = await res.json();
  return (data || []).map(mapProduct);
}

function mapProduct(p: any): Product {
  return {
    id: p.id,
    name: p.name,
    description: p.description,
    price: Number(p.price ?? 0),
    imageUrl: p.imageUrl ?? p.image_url ?? `https://via.placeholder.com/300x200?text=${encodeURIComponent(p.name)}`
  };
}


export async function fetchUsers(): Promise<User[]> {
  const users: User[] = [];
  const maxProbe = 5;
  for (let id = 1; id <= maxProbe; id++) {
    try {
      const res = await fetch(`${API_BASE}/users/${id}`);
      if (!res.ok) continue;
      const u = await res.json();
      users.push({
        id: u.id,
        email: u.email,
        firstName: u.firstName ?? u.first_name ?? "",
        lastName: u.lastName ?? u.last_name ?? ""
      });
    } catch (e) {
    }
  }
  return users;
}

/** Add one product to user's basket via backend */
export async function addToBasket(userId: number | string, productId: number | string, quantity = 1) {
  const res = await fetch(`${API_BASE}/users/${userId}/basket`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ productId: Number(productId), quantity: Number(quantity) })
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => "unknown error");
    throw new Error("Failed to add to basket: " + txt);
  }
  return res.json();
}

/** Checkout: POST to /api/users/{id}/checkout */
export async function checkoutAsUser(userId: number | string) {
  const res = await fetch(`${API_BASE}/users/${userId}/checkout`, {
    method: "POST",
  });
  if (!res.ok) {
    const txt = await res.text().catch(() => "unknown error");
    throw new Error("Checkout failed: " + txt);
  }
  return res.json();
}

const API_BASE = "http://localhost:8080/api/products";

export async function getProducts() {
  const res = await fetch(API_BASE);
  return res.json();
}

export async function createProduct(product: any) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  return res.json();
}

export async function updateProduct(id: number, product: any) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });
  if (res.status === 204) return null;
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export async function deleteProduct(id: number) {
  await fetch(`${API_BASE}/${id}`, { method: "DELETE" });
}
const API_BASE = "http://localhost:8080/api/categories";

export async function getCategories() {
  const res = await fetch(API_BASE);
  return res.json();
}

export async function createCategory(category: any) {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(category),
  });
  return res.json();
}

export async function updateCategory(id: number, category: any) {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(category),
  });
  if (res.status === 204) return null;
  const text = await res.text();
  return text ? JSON.parse(text) : null;
}

export async function deleteCategory(id: number) {
  await fetch(`${API_BASE}/${id}`, {
    method: "DELETE",
  });
}
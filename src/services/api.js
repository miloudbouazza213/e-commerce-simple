const API_URL = "https://fakestoreapi.com";

export async function getProduits() {
  const res = await fetch(`${API_URL}/products`);
  return res.json();
}

export async function getProduit(id) {
  const res = await fetch(`${API_URL}/products/${id}`);
  return res.json();
}
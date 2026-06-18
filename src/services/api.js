const API_URL = "https://api.escuelajs.co/api/v1";


// produits
export async function getProduits() {
  const res = await fetch(`${API_URL}/products`);
  return res.json();
}

//produit par id
export async function getProduit(id) {
  const res = await fetch(`${API_URL}/products/${id}`);
  return res.json();
}

// produit par filtre
export async function getProduitsParFiltre(filtres) {
  const params = new URLSearchParams();

  if (filtres.categoryId) {
    params.append("categoryId", filtres.categoryId);
  }

  const url = `${API_URL}/products/?${params.toString()}`;

  const res = await fetch(url);
  return res.json();
}

//categories
export async function getCategories() {
  const res = await fetch(`${API_URL}/categories`);
  return res.json();
}
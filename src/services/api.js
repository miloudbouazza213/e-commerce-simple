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
  console.log("Filtres reçus dans getProduitsParFiltre:", filtres);

  if (filtres.categoryId) {
    params.append("categoryId", filtres.categoryId);
  }
  if (filtres.title?.trim()) {
    params.append("title", filtres.title.trim());
  }
  if (filtres.priceMin !== null && filtres.priceMin !== undefined) {
    params.append("price_min", filtres.priceMin);
  }
  if (filtres.priceMax !== null && filtres.priceMax !== undefined) {
    params.append("price_max", filtres.priceMax);
  }
  const url = `${API_URL}/products/?${params.toString()}`;
console.log("URL construite pour la requête:", url);
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error("Erreur lors de la récupération des produits");
  }
  return await res.json();
}

//categories
export async function getCategories() {
  const res = await fetch(`${API_URL}/categories`);
  return res.json();
}

//connecter un utilisateur , retoourne un token si 'lutilisateur est connecté
export async function loginUser(email, password) {
  const res = await fetch(`${API_URL}/auth/login`, {  
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ email, password })
  });
  return res.json();
}

//recuperer les information de l'utilisateur connecté
export async function getuserProfile(token) {
  const res = await fetch(`${API_URL}/auth/profile`, {
    method: "GET",
    headers: {
      "Authorization": `Bearer ${token}`
    }
  });
  return res.json();
}

//creer utilisateur
export async function createrUser(name,email,password){
  const res = await fetch(`${API_URL}/users`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    //avatar par défaut pour l'utilisateur car l'api que j'utilise demande un avatar pour créer un utilisateur
    body: JSON.stringify({ name, email, password, avatar:"https://i.pravatar.cc/300" })
  });
  return res.json();
}
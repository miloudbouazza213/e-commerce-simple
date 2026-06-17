import { useEffect, useState } from "react";
import { getProduits } from "../services/api";
import CarteProduit from "../components/CarteProduit";

function Produits() {
  const [produits, setProduits] = useState([]);
  const [loading, setLoading] = useState(true);


  //recuperer tt les produits depuis l'API
  useEffect(() => {
    async function fetchData() {
      const data = await getProduits();
      setProduits(data);
      setLoading(false);
    }

    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="flex flex-col justify-center items-center md:w-6xl m-auto h-full p-2 md:p-4">
      {/* barre de recherche */}
      <div className="w-full mb-4 justify-center items-center flex">
        <input
        id="recherche"
          type="text"
          placeholder="Rechercher un produit..."
          className="border border-gray-300 rounded-md py-2 px-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-2 ">
        {produits.map((produit) => (
          <CarteProduit key={produit.id} produit={produit} />
        ))}
      </div>
    </div>
  );
}

export default Produits;
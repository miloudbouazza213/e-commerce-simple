import { useSearchParams } from "react-router";
import { useQuery } from "@tanstack/react-query";
import { getProduits, getProduitsParFiltre } from "../services/api";
import CarteProduit from "../components/CarteProduit";

function Produits() {
  // Récupérer les paramètres de recherche pour les filtres
  const [searchParams] = useSearchParams();

  // Récupérer tous les produits depuis l'API
  const filtres = {
    categoryId: searchParams.get("categoryId"),

  };

  const { data: produits, isLoading } = useQuery({
    queryKey: ["produits", filtres],
    queryFn: () =>
      filtres.categoryId
        ? getProduitsParFiltre(filtres)
        : getProduits(),
  });

  if (isLoading) return <p>Chargement...</p>;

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
        {produits?.map((produit) => (
          <CarteProduit key={produit.id} produit={produit} />
        ))}
      </div>
    </div>
  );
}

export default Produits;
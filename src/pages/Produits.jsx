import { useSearchParams } from "react-router";
import { useState,useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { getProduitsParFiltre } from "../services/api";
import CarteProduit from "../components/CarteProduit";

function Produits() {
  const [searchParams] = useSearchParams();
  const categoryId = searchParams.get("categoryId");
  const [searchValue, setSearchValue] = useState("");
  const [prixMin, setPrixMin] = useState(null);
  const [prixMax, setPrixMax] = useState(null);
  const [filtres, setFiltres] = useState({
    categoryId,
    title: "",
    priceMin: null,
    priceMax: null,
  });

  useEffect(() => {
    setFiltres((prev) => ({ ...prev, categoryId }));
  }, [categoryId]);


  const { data: produits, isLoading } = useQuery({
    queryKey: ["produits", filtres],
    queryFn: () => getProduitsParFiltre(filtres),
    keepPreviousData: true,
  });


  // rechercher un produit par nom
  function rechercher(event) {
    event.preventDefault();
    setFiltres((prev) => ({
      ...prev,
      title: searchValue.trim(),
      priceMin: document.getElementById("prixmin").value || null,
      priceMax: document.getElementById("prixmax").value || null,
    }));
    console.log("Recherche de produit avec le filtre :", {
      ...filtres,
      title: searchValue.trim(),
    });

  }





  return (
    <div className="flex flex-col justify-center items-center md:w-6xl m-auto h-full p-2 md:p-4">
      {/* barre de recherche */}
      <form
        className="w-full mb-4 justify-center items-center flex gap-2"
        onSubmit={rechercher}
      >
        <input
          id="recherche"
          type="text"
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          placeholder="Rechercher un produit..."
          className="border border-gray-300 rounded-md py-2 px-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <button
          className="bg-blue-500 text-white py-2 px-4 rounded-md hover:bg-blue-600"
          type="submit"
        >
          Rechercher
        </button>

        {/* filtres prix  */}
<label htmlFor="prixmin">Prix minimum :</label>
    <input type="text" id="prixmin" value={prixMin} onChange={(e) => setPrixMin(e.target.value || null)} />
    <label htmlFor="prixmax">Prix maximum :</label>
    <input type="text" id="prixmax" value={prixMax} onChange={(e) => setPrixMax(e.target.value || null)}   />



       
{isLoading && 
<div role="status" class="absolute left-2/3">
   <svg xmlns="http://www.w3.org/2000/svg"
      class="size-8 animate-[spin_0.8s_linear_infinite] fill-blue-600 dark:fill-blue-500" viewBox="0 0 24 24"
      aria-hidden="true">
      <path
         d="M12 22c5.421 0 10-4.579 10-10h-2c0 4.337-3.663 8-8 8s-8-3.663-8-8c0-4.336 3.663-8 8-8V2C6.579 2 2 6.58 2 12c0 5.421 4.579 10 10 10z"
         data-original="#000000" />
   </svg>
   <span class="sr-only">Loading…</span>
</div>

        }
      </form>

        {/* liste des produits */}

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-2 ">
        {produits?.map((produit) => (
          <CarteProduit key={produit.id} produit={produit} />
        ))}
      </div>
    </div>
  );
}

export default Produits;
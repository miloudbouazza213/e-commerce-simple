import { useEffect, useState } from "react";
import { useParams } from "react-router";
import { getProduit } from "../services/api";

function DetailsProduit() {
  const { id } = useParams();
  const [produit, setProduit] = useState(null);

  useEffect(() => {
    async function fetchData() {
      const data = await getProduit(id);
      setProduit(data);
    }

    fetchData();
  }, [id]);

  if (!produit) return <p>Loading...</p>;

  return (
    <div>
      <img src={produit.image} width="200" />
      <h1>{produit.title}</h1>
      <p>{produit.description}</p>
      <h2>{produit.price} €</h2>
    </div>
  );
}

export default DetailsProduit;
import { Link } from "react-router";

function CarteProduit({ produit }) {
  return (
    <div style={{ border: "1px solid #ddd", padding: "10px" }}>
      <img src={produit.image} alt={produit.title} width="100" />
      
      <h3>{produit.title.slice(0, 20)}...</h3>
      <p>{produit.price} €</p>

      <Link to={`/produits/${produit.id}`}>
        Voir détails
      </Link>
    </div>
  );
}

export default CarteProduit;
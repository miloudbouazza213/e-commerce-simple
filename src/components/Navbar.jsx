import { Link } from "react-router";

function Navbar() {
  return (
    <nav style={{ display: "flex", gap: "20px", padding: "10px" }}>
      <Link to="/">Accueil</Link>
      <Link to="/produits">Produits</Link>
    </nav>
  );
}

export default Navbar;
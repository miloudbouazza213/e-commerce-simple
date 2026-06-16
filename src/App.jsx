import { BrowserRouter, Routes, Route } from "react-router";
import Accueil from "./pages/Accueil";
import Navbar from "./components/navbar";
import Produits from "./pages/Produits";
import DetailsProduit from "./pages/DetailsProduit";

function App() {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/produits" element={ <Produits />} />
        <Route path="/produits/:id" element={<DetailsProduit />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
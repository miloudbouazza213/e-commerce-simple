import { BrowserRouter, Routes, Route } from "react-router";
import Accueil from "./pages/Accueil";
import Navbar from "./components/Navbar";
import Produits from "./pages/Produits";
import Compte from "./pages/Compte";
import Panier from "./pages/Panier";
import DetailsProduit from "./pages/DetailsProduit";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UserProvider } from "./context/UserContext";
import { CartProvider } from "./context/CartContext";


const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <UserProvider>
        <CartProvider>
        <BrowserRouter>
          <Navbar />
          <Routes>
            <Route path="/" element={<Accueil />} />
            <Route path="/produits" element={<Produits />} />
            <Route path="/produits/:id" element={<DetailsProduit />} />
            <Route path="/compte" element={<Compte />} />
            <Route path="/panier" element={<Panier />} />
          </Routes>
        </BrowserRouter>
        </CartProvider>
      </UserProvider>
    </QueryClientProvider>
  );
}

export default App;
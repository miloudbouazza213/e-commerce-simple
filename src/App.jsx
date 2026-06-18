import { BrowserRouter, Routes, Route } from "react-router";
import Accueil from "./pages/Accueil";
import Navbar from "./components/Navbar";
import Produits from "./pages/Produits";
import DetailsProduit from "./pages/DetailsProduit";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

  
const queryClient = new QueryClient();

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<Accueil />} />
          <Route path="/produits" element={ <Produits />} />
          <Route path="/produits/:id" element={<DetailsProduit />} />
        </Routes>
      </BrowserRouter>
    </QueryClientProvider>
  );
}

export default App;
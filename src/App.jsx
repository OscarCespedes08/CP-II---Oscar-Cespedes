import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import WhatsAppButton from "./components/ui/WhatsAppButton";
import ProductCard from "./components/products/ProductCard";

import Home from "./screens/Home";
import Products from "./screens/Products";
import Contact from "./screens/Contact";

function App() {
  return (
    <BrowserRouter>

      <div className="min-h-screen bg-gray-100">

        <Navbar brand="DevMarket" />

        <main className="p-8 flex justify-center">
          <ProductCard
            name="Pepita Perez"
            description="Cuenta en decadencia"
            image="/girl-photo.png"
            followers="234"
            likes="120"
            verified={true}
          />
        </main>

        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        
        <WhatsAppButton />

      </div>

    </BrowserRouter>
  );
}

export default App;

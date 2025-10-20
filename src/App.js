import React, { useState } from "react";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

function App() {
  const [page, setPage] = useState("landing");

  const renderPage = () => {
    if (page === "landing") return <LandingPage onShopNow={() => setPage("products")} />;
    if (page === "products") return <ProductList />;
    if (page === "cart") return <Cart />;
  };

  return (
    <div>
      <Navbar onNavigate={setPage} />
      {renderPage()}
    </div>
  );
}

export default App;

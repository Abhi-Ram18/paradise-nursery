import React from "react";
import { useSelector } from "react-redux";

export default function Navbar({ onNavigate }) {
  const cartCount = useSelector((state) =>
    state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
  );

  return (
    <nav className="navbar">
      <button onClick={() => onNavigate("landing")}>Home</button>
      <button onClick={() => onNavigate("products")}>Products</button>
      <button onClick={() => onNavigate("cart")}>
        Cart ({cartCount})
      </button>
    </nav>
  );
}

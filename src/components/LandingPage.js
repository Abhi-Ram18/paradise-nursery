import React from "react";

export default function LandingPage({ onShopNow }) {
  return (
    <div className="landing">
      <h1>Welcome to Paradise Nursery 🌿</h1>
      <p>Your one-stop shop for house plants.</p>
      <button onClick={onShopNow}>Shop Now</button>
    </div>
  );
}

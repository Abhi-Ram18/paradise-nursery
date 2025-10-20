import React from "react";
import { products } from "../data/products";
import ProductCard from "./ProductCard";

export default function ProductList() {
  const aromatic = products.filter(p => p.section === "Aromatic Plants");
  const medicinal = products.filter(p => p.section === "Medicinal Plants");

  return (
    <div>
      <h2>Aromatic Plants</h2>
      <div className="product-grid">
        {aromatic.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
      <h2>Medicinal Plants</h2>
      <div className="product-grid">
        {medicinal.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}

// src/pages/Unisex.jsx
import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Unisex() {
  const list = products.filter((p) => p.category === "UNISEX");

  return (
    <section className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">Unisex — {list.length} items</h1>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {list.map((p) => (
          <ProductCard key={p._id || p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}

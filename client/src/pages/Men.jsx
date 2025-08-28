import products from "../data/products";
import ProductCard from "../components/ProductCard";

export default function Men() {
  const list = products.filter((p) => p.category === "MEN");

  return (
    <section className="container mx-auto px-4 py-6">
      <h1 className="text-2xl font-bold mb-4">
        Men’s Collection — {list.length} items
      </h1>
      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {list.map((p) => (
          <ProductCard key={p._id || p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}

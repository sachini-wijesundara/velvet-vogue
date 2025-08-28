import { useSearchParams } from "react-router-dom";
import products from "../data/products";
import ProductCard from "../components/ProductCard";

const CAT_MAP = {
  TSHIRTS: "WOMEN_TSHIRTS",
  PANTS: "WOMEN_PANTS",
  DRESSES: "WOMEN_DRESSES",
  MAXI: "WOMEN_MAXI",
};

export default function Women() {
  const [params, setParams] = useSearchParams();
  const uiCat = (params.get("category") || "").toUpperCase(); // e.g. "TSHIRTS"

  // base: women's only
  const womens = products.filter(
    (p) => typeof p.category === "string" && p.category.startsWith("WOMEN_")
  );

  const activeKey = CAT_MAP[uiCat]; // maps to data category
  const visible = activeKey ? womens.filter((p) => p.category === activeKey) : womens;

  const btn = (key, label) => {
    const active = uiCat === key;
    return (
      <button
        key={key}
        onClick={() => setParams(key ? { category: key } : {})}
        className={`px-4 py-2 rounded-full text-sm font-semibold border ${
          active ? "bg-ebony text-white border-ebony" : "border-ebony/20 hover:bg-ebony/5"
        }`}
      >
        {label}
      </button>
    );
  };

  return (
    <section className="container mx-auto px-4 py-6">
      {/* top filter bar LEFT-aligned */}
      <div className="flex gap-3 mb-5">
        {btn("TSHIRTS", "T-SHIRTS")}
        {btn("PANTS", "PANTS")}
        {btn("DRESSES", "DRESSES")}
        {btn("MAXI", "MAXI DRESSES")}
      </div>

      <h1 className="text-2xl font-bold mb-4">
        All Women’s — {visible.length} {visible.length === 1 ? "item" : "items"}
      </h1>

      {visible.length === 0 && <div>No products found.</div>}

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {visible.map((p) => (
          <ProductCard key={p._id || p.slug} p={p} />
        ))}
      </div>
    </section>
  );
}

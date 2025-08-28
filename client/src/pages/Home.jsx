import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import HeroCarousel from "../components/HeroCarousel";
import FeaturesStrip from "../components/FeaturesStrip";
import ProductCard from "../components/ProductCard";
import api from "../lib/axios";

// Local fallback (uses /public/images/... paths)
import localProducts from "../data/products";

export default function Home() {
  const [newArrivals, setNewArrivals] = useState([]);
  const [usingLocal, setUsingLocal] = useState(false);

  useEffect(() => {
    document.title = "Velvet Vogue — Home";

    async function load() {
      try {
        // Try API first: ask for newest 6
        const res = await api.get("/products", {
          params: { sort: "new", limit: 6, page: 1 },
        });

        let items = res.data?.data || [];
        // If backend doesn't filter by "isNew", prefer items flagged as new; else take latest.
        const flagged = items.filter((p) => p.isNew);
        if (flagged.length) items = flagged;

        setNewArrivals(items.slice(0, 6));
        setUsingLocal(false);
      } catch {
        // Fallback to local data in src/data/products.js
        const items = (localProducts || []).filter((p) => p.isNew).slice(0, 6);
        setNewArrivals(items);
        setUsingLocal(true);
      }
    }

    load();
  }, []);

  return (
    <div className="bg-ivory text-ebony">
      {/* Global header/nav are in App.jsx; keep Home focused on content */}
      <HeroCarousel />
      <FeaturesStrip />

      <section className="container mx-auto px-4 py-10">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h3 className="text-2xl font-bold">New Arrivals</h3>
          <div className="flex items-center gap-3">
            {usingLocal && (
              <span className="text-xs rounded-lg bg-amber-100 text-amber-700 px-2 py-1">
                offline demo
              </span>
            )}
            <Link to="/shop" className="btn btn-outline">Shop the drop</Link>
          </div>
        </div>

        {newArrivals.length === 0 ? (
          <div className="opacity-70">
            No new items yet. Start your API or add products with <code>isNew: true</code> to
            <code> src/data/products.js</code>.
          </div>
        ) : (
          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {newArrivals.map((p) => (
              <ProductCard key={p._id || p.slug} p={p} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

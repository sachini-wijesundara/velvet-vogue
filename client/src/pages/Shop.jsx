import { useEffect, useMemo, useState } from "react";
import { useLocation } from "react-router-dom";
import api from "../lib/axios";
import ProductCard from "../components/ProductCard";

// ⬇️ Optional local fallback; comment out if you don't want fallback mode.
// Create this file with an array of products using /images/... from public.
import localProducts from "../data/products";

export default function Shop() {
  const { search } = useLocation();
  const urlCat = useMemo(
    () => new URLSearchParams(search).get("category") || "",
    [search]
  );

  // UI state
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [usingLocal, setUsingLocal] = useState(false); // shows when fallback is used

  // filters
  const [q, setQ] = useState("");
  const [category, setCategory] = useState(urlCat);
  const [price, setPrice] = useState({ min: "", max: "" });
  const [sort, setSort] = useState("new");
  const [page, setPage] = useState(1);
  const limit = 12;

  // ---------- Helpers ----------
  const normalize = (s = "") => s.toString().toLowerCase().trim();

  const applyLocalFiltering = (items, params) => {
    let arr = [...items];

    if (params.category) {
      const c = normalize(params.category);
      arr = arr.filter((p) => normalize(p.category) === c);
    }
    if (params.q) {
      const k = normalize(params.q);
      arr = arr.filter(
        (p) =>
          normalize(p.title).includes(k) ||
          normalize(p.description || "").includes(k) ||
          (Array.isArray(p.tags) && p.tags.some((t) => normalize(t).includes(k)))
      );
    }
    if (params.min) arr = arr.filter((p) => Number(p.price) >= Number(params.min));
    if (params.max) arr = arr.filter((p) => Number(p.price) <= Number(params.max));

    switch (params.sort) {
      case "price_asc":
        arr.sort((a, b) => Number(a.price) - Number(b.price));
        break;
      case "price_desc":
        arr.sort((a, b) => Number(b.price) - Number(a.price));
        break;
      default:
        // "new" → prefer isNew then newest by createdAt if available
        arr.sort((a, b) => {
          const aNew = a.isNew ? 1 : 0;
          const bNew = b.isNew ? 1 : 0;
          if (aNew !== bNew) return bNew - aNew;
          const ad = new Date(a.createdAt || 0).getTime();
          const bd = new Date(b.createdAt || 0).getTime();
          return bd - ad;
        });
    }

    const totalLocal = arr.length;
    const start = (params.page - 1) * params.limit;
    const end = start + params.limit;
    const pageData = arr.slice(start, end);
    return { pageData, totalLocal };
  };

  // ---------- Data loader (API first, local fallback) ----------
  async function fetchData(p = 1) {
    setLoading(true);
    const params = {
      page: p,
      limit,
      sort,
      q: q || undefined,
      category: category || undefined,
      min: price.min || undefined,
      max: price.max || undefined,
    };

    try {
      const res = await api.get("/products", { params });
      const items = res.data?.data || [];
      setData(items);
      setTotal(res.data?.total ?? items.length ?? 0);
      setPage(res.data?.page || p);
      setUsingLocal(false);
    } catch {
      // fallback to local data if API not reachable
      const { pageData, totalLocal } = applyLocalFiltering(
        Array.isArray(localProducts) ? localProducts : [],
        { ...params, page: p }
      );
      setData(pageData);
      setTotal(totalLocal);
      setPage(p);
      setUsingLocal(true);
    } finally {
      setLoading(false);
    }
  }

  // ---------- Effects ----------
  useEffect(() => {
    document.title = "Velvet Vogue — Shop";
  }, []);

  useEffect(() => {
    setCategory(urlCat);
  }, [urlCat]);

  // Refetch when category/sort change automatically
  useEffect(() => {
    fetchData(1);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [category, sort]);

  const totalPages = Math.max(1, Math.ceil(total / limit));

  // ---------- UI ----------
  return (
    <section className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold">
          {total ? `SHOWING ALL ${total} RESULTS` : "Shop"}
        </h2>
        <div className="flex items-center gap-2">
          {usingLocal && (
            <span className="text-xs rounded-lg bg-amber-100 text-amber-700 px-2 py-1">
              offline demo
            </span>
          )}
          <select
            className="input w-48"
            value={sort}
            onChange={(e) => setSort(e.target.value)}
          >
            <option value="new">Newest</option>
            <option value="price_asc">Price: Low → High</option>
            <option value="price_desc">Price: High → Low</option>
          </select>
        </div>
      </div>

      {/* Filters row */}
      <div className="grid sm:grid-cols-4 gap-3">
        <input
          className="input"
          placeholder="Search…"
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <input
          className="input"
          placeholder="Category (e.g., T-SHIRTS)"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        />
        <input
          className="input"
          placeholder="Min price"
          value={price.min}
          onChange={(e) => setPrice({ ...price, min: e.target.value })}
        />
        <input
          className="input"
          placeholder="Max price"
          value={price.max}
          onChange={(e) => setPrice({ ...price, max: e.target.value })}
        />
      </div>
      <div>
        <button className="btn btn-primary" onClick={() => fetchData(1)}>
          Apply
        </button>
      </div>

      {loading && <div>Loading…</div>}
      {!loading && data.length === 0 && <div>No products found.</div>}

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
        {data.map((p) => (
          <ProductCard key={p._id || p.slug} p={p} />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-2">
          <button
            className="btn btn-outline"
            disabled={page <= 1}
            onClick={() => fetchData(page - 1)}
          >
            Prev
          </button>
          <div className="px-3 py-2 rounded-xl border border-ebony/20">
            Page {page} / {totalPages}
          </div>
          <button
            className="btn btn-outline"
            disabled={page >= totalPages}
            onClick={() => fetchData(page + 1)}
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
}
const applyLocalFiltering = (items, params) => {
  let arr = [...items];

  // --- special union: Dresses shows Dresses + Maxi ---
  const normalize = (s = "") => s.toString().toUpperCase().trim();
  const requested = normalize(params.category || "");

  if (requested) {
    if (requested === "WOMEN_DRESSES") {
      arr = arr.filter(
        (p) =>
          normalize(p.category) === "WOMEN_DRESSES" ||
          normalize(p.category) === "WOMEN_MAXI"
      );
    } else {
      arr = arr.filter((p) => normalize(p.category) === requested);
    }
  }

  if (params.q) {
    const k = params.q.toLowerCase();
    arr = arr.filter(
      (p) =>
        (p.title || "").toLowerCase().includes(k) ||
        (p.description || "").toLowerCase().includes(k) ||
        (Array.isArray(p.tags) && p.tags.some((t) => (t || "").toLowerCase().includes(k)))
    );
  }
  if (params.min) arr = arr.filter((p) => Number(p.price) >= Number(params.min));
  if (params.max) arr = arr.filter((p) => Number(p.price) <= Number(params.max));

  switch (params.sort) {
    case "price_asc":
      arr.sort((a, b) => Number(a.price) - Number(b.price));
      break;
    case "price_desc":
      arr.sort((a, b) => Number(b.price) - Number(a.price));
      break;
    default:
      arr.sort((a, b) => {
        const aNew = a.isNew ? 1 : 0;
        const bNew = b.isNew ? 1 : 0;
        if (aNew !== bNew) return bNew - aNew;
        const ad = new Date(a.createdAt || 0).getTime();
        const bd = new Date(b.createdAt || 0).getTime();
        return bd - ad;
      });
  }

  const totalLocal = arr.length;
  const start = (params.page - 1) * params.limit;
  const end = start + params.limit;
  const pageData = arr.slice(start, end);
  return { pageData, totalLocal };
};

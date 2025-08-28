// src/components/ProductCard.jsx
import { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import AddToCartModal from "./AddToCartModal";

export default function ProductCard({ p }) {
  const sizes = Array.isArray(p.sizes) ? p.sizes : [];
  const [size, setSize] = useState(sizes[0] || null);
  const [open, setOpen] = useState(false);

  const img = useMemo(
    () => (Array.isArray(p.images) ? p.images[0] : "") || "",
    [p]
  );

  // Pass currently picked options into the modal
  const picked = { ...p, size };

  return (
    <div className="card">
      <Link to={`/product/${p.slug || p._id}`}>
        {/* Portrait frame so full garment is visible */}
        <div className="aspect-[3/4] bg-white rounded-xl mb-3 overflow-hidden grid place-items-center border border-ebony/10">
          {img ? (
            <img src={img} alt={p.title} className="w-full h-full object-contain" />
          ) : (
            <span className="text-sm opacity-60">No image</span>
          )}
        </div>
      </Link>

      <h3 className="font-semibold line-clamp-2">{p.title}</h3>
      <div className="mt-1 font-bold">
        LKR {Number(p.price || 0).toLocaleString("en-LK")}
      </div>

      {sizes.length > 0 && (
        <div className="mt-2 flex flex-wrap gap-2">
          {sizes.map((s) => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`px-3 py-1 rounded-lg text-sm border ${
                size === s
                  ? "bg-ebony text-white border-ebony"
                  : "border-ebony/20 hover:bg-ebony/5"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      )}

      <div className="mt-3 flex gap-2">
        <button
          className="btn btn-primary flex-1"
          onClick={() => {
            // Require size before opening the modal (if the product has sizes)
            if (sizes.length && !size) {
              alert("Please select a size");
              return;
            }
            setOpen(true);
          }}
        >
          Add to cart
        </button>
        <Link to={`/product/${p.slug || p._id}`} className="btn btn-outline">
          Details
        </Link>
      </div>

      {/* Miika-style confirmation modal (size + qty, Add To Cart / Continue) */}
      <AddToCartModal product={picked} open={open} onClose={() => setOpen(false)} />
    </div>
  );
}

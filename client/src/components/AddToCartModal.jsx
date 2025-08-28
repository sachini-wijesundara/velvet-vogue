// src/components/AddToCartModal.jsx
import { useEffect, useMemo, useState } from "react";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

export default function AddToCartModal({ product, open, onClose }) {
  const { add } = useCart();
  const nav = useNavigate();

  // 🧠 Hooks must be called on every render (even when closed)
  const sizes = useMemo(
    () => (Array.isArray(product?.sizes) ? product.sizes : []),
    [product]
  );

  // default size derives from product whenever it changes
  const [size, setSize] = useState(sizes[0] || null);
  useEffect(() => {
    setSize(product?.size ?? (Array.isArray(product?.sizes) ? product.sizes[0] : null));
  }, [product]);

  const [qty, setQty] = useState(1);
  useEffect(() => setQty(1), [product]);

  const img = useMemo(
    () =>
      (Array.isArray(product?.images) ? product.images[0] : "") ||
      "/images/placeholder.png",
    [product]
  );

  const mustPickSize = sizes.length > 0 && !size;

  const confirm = (goToCart) => {
    if (mustPickSize) {
      alert("Please select a size");
      return;
    }
    add({ ...product, size }, qty);
    if (goToCart) nav("/cart");
    onClose?.();
  };

  // ❗ After calling hooks, we can safely short-circuit render
  if (!open || !product) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-2xl p-6 max-w-3xl w-full relative">
        <button
          className="absolute top-3 right-3 text-gray-600 hover:text-black"
          onClick={onClose}
        >
          ✕
        </button>

        <div className="grid md:grid-cols-[320px_1fr] gap-6">
          <img
            src={img}
            alt={product.title}
            className="rounded-xl border object-cover w-full h-[420px]"
          />

          <div className="flex flex-col">
            <h2 className="text-2xl font-semibold">{product.title}</h2>
            <p className="text-gray-600 mt-1">
              LKR {Number(product.price || 0).toLocaleString("en-LK")}
            </p>

            {/* Size selector */}
            {sizes.length > 0 && (
              <div className="mt-5">
                <div className="text-sm font-medium mb-2">Size *</div>
                <div className="flex flex-wrap gap-2">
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
              </div>
            )}

            {/* Quantity */}
            <div className="mt-5">
              <div className="text-sm font-medium mb-2">Quantity</div>
              <div className="flex items-center border rounded-xl overflow-hidden w-32">
                <button
                  className="px-3 py-2 bg-gray-100"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                >
                  −
                </button>
                <input
                  className="w-16 text-center outline-none"
                  value={qty}
                  onChange={(e) =>
                    setQty(Math.max(1, Math.min(99, parseInt(e.target.value || "1", 10))))
                  }
                />
                <button
                  className="px-3 py-2 bg-gray-100"
                  onClick={() => setQty((q) => Math.min(99, q + 1))}
                >
                  +
                </button>
              </div>
            </div>

            <div className="mt-auto flex flex-wrap gap-3 pt-6">
              <button className="btn btn-primary" onClick={() => confirm(true)}>
                Add To Cart
              </button>
              <button className="btn btn-outline" onClick={() => confirm(false)}>
                Continue Shopping
              </button>
            </div>

            {mustPickSize && (
              <p className="text-red-600 text-sm mt-2">
                Please select a size to continue.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

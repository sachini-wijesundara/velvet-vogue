import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

const money = (n) =>
  `LKR ${Number(n || 0).toLocaleString("en-LK", { maximumFractionDigits: 2 })}`;

const SHIPPING_THRESHOLD = 7500;
const SHIPPING_FEE = 450;

export default function Cart() {
  const { items, update, remove, clear, subtotal } = useCart();

  const shipping = subtotal === 0 ? 0 : subtotal >= SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
  const total = subtotal + shipping;

  if (!items.length) {
    return (
      <div className="container py-12">
        <h1 className="text-2xl font-bold mb-6">My Cart</h1>
        <div className="flex items-center gap-3">
          <p>
            No items yet. Go to{" "}
            <Link to="/shop" className="link">Shop</Link> and add some.
          </p>
          <button className="btn btn-outline" onClick={clear}>Clear cart</button>
        </div>
      </div>
    );
  }

  return (
    <div className="container grid lg:grid-cols-[1fr_360px] gap-8 py-12">
      {/* Items */}
      <div>
        <h1 className="text-2xl font-bold mb-6">My cart</h1>
        <div className="space-y-6">
          {items.map((it) => (
            <div key={`${it.slug}-${it.size || ""}-${it.color || ""}`} className="flex gap-4 border-b pb-4">
              <Link to={`/product/${it.slug}`} className="w-28 shrink-0">
                <img
                  src={it.images?.[0] || "/images/placeholder.png"}
                  alt={it.title}
                  className="rounded-xl border object-cover w-28 h-36"
                />
              </Link>

              <div className="flex flex-col justify-between flex-1">
                <div>
                  <Link to={`/product/${it.slug}`} className="font-semibold text-lg">
                    {it.title}
                  </Link>
                  <div className="text-sm text-gray-500 mt-1 space-x-3">
                    {it.size && <span>Size: {it.size}</span>}
                    {it.color && <span>Color: {it.color}</span>}
                  </div>
                </div>

                <div className="flex items-center gap-6 mt-2">
                  <Quantity
                    qty={it.qty || 1}
                    onChange={(q) => update(it, Math.max(1, Math.min(99, q)))}
                  />
                  <div className="font-semibold">{money(it.price)}</div>
                  <button
                    className="text-gray-500 hover:text-red-500"
                    title="Remove"
                    onClick={() => remove(it)}
                  >
                    🗑
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Extras */}
        <div className="mt-6 space-y-4">
          <details className="bg-white/70 border rounded-xl p-3">
            <summary className="font-medium cursor-pointer">Enter a promo code</summary>
            <div className="mt-3 flex gap-2">
              <input className="input" placeholder="VV10" />
              <button className="btn btn-primary">Apply</button>
            </div>
          </details>

          <details className="bg-white/70 border rounded-xl p-3">
            <summary className="font-medium cursor-pointer">Add a note</summary>
            <textarea rows={3} className="input mt-3" placeholder="Add a note to your order…" />
          </details>
        </div>
      </div>

      {/* Summary */}
      <aside>
        <div className="card">
          <h2 className="text-lg font-bold mb-3">Order summary</h2>
          <div className="flex justify-between py-1"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="flex justify-between py-1"><span>Delivery</span><span>{shipping === 0 ? "Free" : money(shipping)}</span></div>
          <hr className="my-3" />
          <div className="flex justify-between font-bold text-lg">
            <span>Total</span><span>{money(total)}</span>
          </div>
          <p className="text-xs text-gray-500 mt-2">Please check our size chart before placing the order.</p>
          <button className="btn btn-primary w-full mt-4">Checkout</button>
          <div className="flex items-center gap-2 text-sm text-gray-500 mt-2">
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block" /> Secure Checkout
          </div>
        </div>
        <Link to="/shop" className="link block mt-4">← Continue Browsing</Link>
      </aside>
    </div>
  );
}

function Quantity({ qty, onChange }) {
  return (
    <div className="flex items-center border rounded-xl overflow-hidden">
      <button className="px-3 py-1 bg-gray-100" onClick={() => onChange(qty - 1)}>-</button>
      <input className="w-12 text-center outline-none" value={qty} onChange={(e) => onChange(parseInt(e.target.value || "1", 10))} />
      <button className="px-3 py-1 bg-gray-100" onClick={() => onChange(qty + 1)}>+</button>
    </div>
  );
}

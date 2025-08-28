import { Link } from "react-router-dom";
import { useCart, formatLKR } from "../context/CartContext";

export default function CartDrawer() {
  const {
    items,
    updateQty,
    removeItem,
    subtotal,
    delivery,
    total,
    isDrawerOpen,
    closeDrawer,
  } = useCart();

  return (
    <>
      {/* Backdrop */}
      <div
        className={`fixed inset-0 bg-black/40 transition-opacity z-40 ${
          isDrawerOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={closeDrawer}
      />

      {/* Panel */}
      <aside
        className={`fixed right-0 top-0 bottom-0 w-[380px] max-w-[90vw] bg-white z-50 shadow-xl transform transition-transform ${
          isDrawerOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">Cart ({items.length} item{items.length!==1?"s":""})</h3>
          <button onClick={closeDrawer} aria-label="Close" className="text-2xl leading-none">×</button>
        </div>

        <div className="p-4 space-y-4 overflow-y-auto h-[calc(100%-220px)]">
          {items.length === 0 ? (
            <p className="text-gray-500">Your cart is empty.</p>
          ) : (
            items.map((i) => (
              <div key={i.key} className="flex gap-3">
                <img
                  src={i.image}
                  alt={i.title}
                  className="w-16 h-20 rounded object-cover bg-gray-100"
                />
                <div className="flex-1">
                  <div className="flex justify-between">
                    <p className="font-medium leading-tight">{i.title}</p>
                    <p className="font-medium">{formatLKR(i.price)}</p>
                  </div>
                  <p className="text-sm text-gray-500">Size: {i.size}</p>

                  <div className="mt-2 flex items-center gap-2">
                    <button
                      className="w-7 h-7 border rounded"
                      onClick={() => updateQty(i.key, i.qty - 1)}
                      disabled={i.qty <= 1}
                    >
                      −
                    </button>
                    <span className="w-7 text-center">{i.qty}</span>
                    <button
                      className="w-7 h-7 border rounded"
                      onClick={() => updateQty(i.key, i.qty + 1)}
                    >
                      +
                    </button>

                    <button
                      className="ml-auto text-red-500 text-sm hover:underline"
                      onClick={() => removeItem(i.key)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t space-y-3">
          <div>
            <label className="text-sm text-gray-600">Enter a promo code</label>
            <input
              className="mt-1 w-full border rounded px-3 py-2"
              placeholder="Promo code"
            />
          </div>

          <div className="flex justify-between text-sm">
            <span>Estimated total</span>
            <span className="font-semibold">{formatLKR(total)}</span>
          </div>

          <Link
            to="/cart"
            className="block text-center bg-ebony text-white rounded py-3 font-medium hover:bg-ebony/90"
            onClick={closeDrawer}
          >
            View Cart
          </Link>
        </div>
      </aside>
    </>
  );
}

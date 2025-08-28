import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../lib/axios";
import { useCart } from "../context/CartContext";

export default function ProductDetails() {
  const { slug } = useParams();
  const [p, setP] = useState(null);
  const [size, setSize] = useState(null);
  const [color, setColor] = useState(null);
  const { add } = useCart();
  const nav = useNavigate();

  useEffect(() => {
    (async () => {
      const res = await api.get("/products/" + slug).catch(() => null);
      const item = res?.data;
      if (item) {
        document.title = `Velvet Vogue — ${item.title}`;
        setP(item);
        setSize(item.sizes?.[0] || null);
        setColor(item.colors?.[0] || null);
      }
    })();
  }, [slug]);

  if (!p) return <div className="container py-8">Loading…</div>;

  const addToCart = () => {
    if (p.sizes?.length && !size) return alert("Please select a size");
    add({ ...p, size, color }, 1);
    nav("/cart");
  };

  return (
    <div className="container py-8">
      {/* ...your product UI... */}
      <button className="btn btn-primary mt-4" onClick={addToCart}>Add To Cart</button>
    </div>
  );
}

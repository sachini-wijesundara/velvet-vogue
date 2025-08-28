import { NavLink, useLocation } from "react-router-dom";

const cats = [
  { key: "T-SHIRTS", label: "T-SHIRTS" },
  { key: "PANTS", label: "PANTS" },
  { key: "DRESSES", label: "DRESSES" },
  { key: "MAXI DRESSES", label: "MAXI DRESSES" },
];

export default function CategoryBar({ base = "/women" }) {
  const { search } = useLocation();
  const current = new URLSearchParams(search).get("category");

  return (
    <div className="bg-ivory/60 border-b border-ebony/10">
      <div className="container mx-auto px-4 py-3 flex gap-2 justify-start">
        {cats.map((c) => {
          const active = String(current || "").toUpperCase() === c.key;
          return (
            <NavLink
              key={c.key}
              to={`${base}?category=${encodeURIComponent(c.key)}`}
              className={`px-4 py-2 rounded-2xl text-sm border transition
                ${active
                  ? "bg-ebony text-white border-ebony"
                  : "bg-white border-ebony/20 hover:bg-ebony/5"}`}
            >
              {c.label}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}

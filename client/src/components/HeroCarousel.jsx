import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const slides = [
  {
    title: "MEN’S BREEZE FLEX SHORTS",
    subtitle: "Introducing",
    cta: "Wear the vibe",
    imageLeft:
      "https://images.unsplash.com/photo-1520975916090-3105956dac38?q=80&w=1200&auto=format&fit=crop",
    imageRight: "/images/short.png",
  },
  {
    title: "NEW SEASON T-SHIRTS",
    subtitle: "Comfy cotton",
    cta: "Shop tees",
    imageLeft: "/images/unisex1.jpg",
    imageRight:
      "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop",
  },
];

export default function HeroCarousel() {
  const [i, setI] = useState(0);

  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % slides.length), 1000);
    return () => clearInterval(t);
  }, []);

  const s = slides[i];

  return (
    <div className="bg-gray-100">
      {/* items-stretch + same aspect on both columns keeps heights identical */}
      <div className="container mx-auto px-4 py-6 grid md:grid-cols-2 gap-4 items-stretch">
        {/* Left image */}
        <div className="rounded-2xl overflow-hidden aspect-[4/5]">
          <img
            src={s.imageLeft}
            alt="Collection visual left"
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
        </div>

        {/* Right image with overlay */}
        <div className="rounded-2xl overflow-hidden aspect-[4/5] relative">
          <img
            src={s.imageRight}
            alt="Collection visual right"
            className="w-full h-full object-cover object-center"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-white/80 md:bg-white/70 p-6 md:p-10 flex flex-col justify-center">
            <p className="text-gray-600">{s.subtitle}</p>
            <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
              {s.title}
            </h2>
            <Link
              to="/shop"
              className="btn btn-primary mt-5 uppercase tracking-wide"
            >
              {s.cta}
            </Link>
          </div>
        </div>
      </div>

      {/* Dots */}
      <div className="flex items-center justify-center gap-2 pb-6">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setI(idx)}
            className={`h-1 rounded-full transition-all ${
              idx === i ? "w-10 bg-ebony" : "w-5 bg-black/40"
            }`}
            aria-label={`Go to slide ${idx + 1}`}
          />
        ))}
      </div>
    </div>
  );
}

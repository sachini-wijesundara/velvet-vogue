// src/data/products.js
const products = [
  // =========================
  // WOMEN — T-SHIRTS
  // =========================
  {
    _id: "wt1",
    title: "Women Oversized Tee — Minimal White",
    slug: "women-oversized-tee-minimal-white",
    price: 3200,
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/wtishirts1.png"],
    isNew: true,
    category: "WOMEN_TSHIRTS",
    description: "Premium oversized t-shirt for women."
  },
  {
    _id: "wt2",
    title: "Women Oversized Tee — Street Graphic",
    slug: "women-oversized-tee-street-graphic",
    price: 3500,
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/wtshirts2.png"],
    isNew: false,
    category: "WOMEN_TSHIRTS",
    description: "Bold graphic on soft cotton."
  },
  {
    _id: "wt3",
    title: "Women Oversized Tee — Mono Print",
    slug: "women-oversized-tee-mono-print",
    price: 3400,
    sizes: ["M", "L", "XL"],
    images: ["/images/wtishirt3.png"],
    isNew: false,
    category: "WOMEN_TSHIRTS",
    description: "Monochrome print, relaxed fit."
  },

  // =========================
  // WOMEN — PANTS
  // =========================
  {
    _id: "wp1",
    title: "Women High-Rise Pants — Sand",
    slug: "women-high-rise-pants-sand",
    price: 5900,
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/pants1.png"],
    isNew: true,
    category: "WOMEN_PANTS",
    description: "High-rise tailored pants."
  },
  {
    _id: "wp2",
    title: "Women Wide-Leg Pants — Black",
    slug: "women-wide-leg-pants-black",
    price: 6200,
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/pants2.png"],
    isNew: false,
    category: "WOMEN_PANTS",
    description: "Relaxed wide-leg silhouette."
  },
  {
    _id: "wp4",
    title: "Women Cargo Pants — Olive",
    slug: "women-cargo-pants-olive",
    price: 6400,
    sizes: ["S", "M", "L"],
    images: ["/images/pants4.png"],
    isNew: false,
    category: "WOMEN_PANTS",
    description: "Utility style cargo pants."
  },

  // =========================
  // WOMEN — DRESSES
  // =========================
  {
    _id: "wd1",
    title: "Floral Summer Dress",
    slug: "floral-summer-dress",
    price: 6900,
    sizes: ["S", "M", "L"],
    images: ["/images/dresses1.png"],
    isNew: true,
    category: "WOMEN_DRESSES",
    description: "Lightweight floral print."
  },
  {
    _id: "wd2",
    title: "Satin Slip Dress — Champagne",
    slug: "satin-slip-dress-champagne",
    price: 7200,
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/dresses2.png"],
    isNew: false,
    category: "WOMEN_DRESSES",
    description: "Elegant satin slip."
  },
  {
    _id: "wd3",
    title: "Wrap Dress — Navy",
    slug: "wrap-dress-navy",
    price: 7100,
    sizes: ["S", "M", "L"],
    images: ["/images/dresses3.png"],
    isNew: false,
    category: "WOMEN_DRESSES",
    description: "Classic wrap silhouette."
  },
  {
    _id: "wd4",
    title: "Linen Day Dress — Ivory",
    slug: "linen-day-dress-ivory",
    price: 6800,
    sizes: ["S", "M", "L"],
    images: ["/images/dresses4.png"],
    isNew: false,
    category: "WOMEN_DRESSES",
    description: "Breathable linen blend."
  },

  // =========================
  // WOMEN — MAXI DRESSES
  // =========================
  {
    _id: "wm1",
    title: "Maxi Dress — Ocean Blue",
    slug: "maxi-dress-ocean-blue",
    price: 7900,
    sizes: ["S", "M", "L", "XL"],
    images: ["/images/maxidress1.png"],
    isNew: true,
    category: "WOMEN_MAXI",
    description: "Flowy full-length maxi."
  },
  {
    _id: "wm2",
    title: "Maxi Dress — Classic Black",
    slug: "maxi-dress-classic-black",
    price: 8200,
    sizes: ["S", "M", "L"],
    images: ["/images/maxidress2.png"],
    isNew: false,
    category: "WOMEN_MAXI",
    description: "Timeless black maxi."
  },
  {
    _id: "wm3",
    title: "Maxi Dress — Green Palm",
    slug: "maxi-dress-green-palm",
    price: 8100,
    sizes: ["M", "L", "XL"],
    images: ["/images/maxidress3.png"],
    isNew: false,
    category: "WOMEN_MAXI",
    description: "Tropical print maxi."
  },

  // =========================
  // MEN’S COLLECTION
  // =========================
  {
    _id: "m1",
    title: "Men Oversized Tee — Classic Black",
    slug: "men-oversized-tee-black",
    price: 3500,
    sizes: ["M", "L", "XL"],
    images: ["/images/men1.png.jpeg"], // matches your file
    isNew: true,
    category: "MEN",
    description: "Timeless black oversized tee."
  },
  {
    _id: "m2",
    title: "Men Oversized Tee — Street Fit",
    slug: "men-oversized-tee-street",
    price: 3700,
    sizes: ["M", "L", "XL", "XXL"],
    images: ["/images/men2.png.jpeg"],
    isNew: false,
    category: "MEN",
    description: "Streetwear style oversized t-shirt."
  },
  {
    _id: "m3",
    title: "Men Oversized Tee — White Edition",
    slug: "men-oversized-tee-white",
    price: 3400,
    sizes: ["M", "L"],
    images: ["/images/men3.png"],
    isNew: false,
    category: "MEN",
    description: "Clean white oversized t-shirt."
  },
  {
    _id: "m4",
    title: "Men Oversized Tee — Graphic Print",
    slug: "men-oversized-tee-graphic",
    price: 3600,
    sizes: ["M", "L", "XL"],
    images: ["/images/men4.png"],
    isNew: true,
    category: "MEN",
    description: "Oversized tee with bold graphic print."
  },

  // =========================
  // UNISEX
  // =========================
  {
    _id: "u1",
    title: "Oversized Unisex Tee — Classic Black",
    slug: "oversized-tee-black",
    price: 2500,
    sizes: ["M", "L", "XL", "XXL"],
    images: ["/images/unisex1.jpg"],
    isNew: true,
    category: "UNISEX",
    description: "Relaxed unisex tee."
  },
  {
    _id: "u2",
    title: "Oversized Unisex Tee — Graphic Print",
    slug: "oversized-tee-graphic",
    price: 2800,
    sizes: ["M", "L", "XL"],
    images: ["/images/unisex2.png"],
    isNew: false,
    category: "UNISEX",
    description: "Bold graphic print."
  },
  {
    _id: "u3",
    title: "Oversized Unisex Tee — Black Edition",
    slug: "oversized-tee-black-edition",
    price: 2700,
    sizes: ["L", "XL", "XXL"],
    images: ["/images/unisex3.png"],
    isNew: true,
    category: "UNISEX",
    description: "Urban black tee."
  },
  {
    _id: "u4",
    title: "Oversized Unisex Tee — Minimal Logo",
    slug: "oversized-tee-logo",
    price: 3000,
    sizes: ["M", "L", "XL"],
    images: ["/images/unisex4.png"],
    isNew: false,
    category: "UNISEX",
    description: "Minimal front logo."
  }
];

export default products;

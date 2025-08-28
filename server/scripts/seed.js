import "dotenv/config.js";
import mongoose from "mongoose";
import Product from "../src/models/Product.js";

await mongoose.connect(process.env.MONGO_URI);

await Product.deleteMany({ category: "T-SHIRTS" });

await Product.insertMany([
  {
    title: "Graphic Skull Tee",
    slug: "graphic-skull-tee",
    price: 3490,
    category: "T-SHIRTS",
    sizes: ["S","M","L","XL"],
    isNew: true,
    images: ["https://images.unsplash.com/photo-1520974735194-8d95f2b1df13?q=80&w=1200&auto=format&fit=crop"],
    description: "100% cotton. Relaxed fit. Screen-printed graphic.",
    tags: ["graphic","cotton"]
  },
  {
    title: "Gajaman Print Tee",
    slug: "gajaman-tee",
    price: 3290,
    category: "T-SHIRTS",
    sizes: ["S","M","L"],
    images: ["https://images.unsplash.com/photo-1512436991641-6745cdb1723f?q=80&w=1200&auto=format&fit=crop"],
    description: "Soft jersey tee with local heritage print.",
    tags: ["print","heritage"]
  },
  {
    title: "Classic Black Tee",
    slug: "classic-black-tee",
    price: 2990,
    category: "T-SHIRTS",
    sizes: ["S","M","L","XL","XXL"],
    images: ["https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=1200&auto=format&fit=crop"],
    description: "Your everyday tee. Pre-shrunk cotton.",
    tags: ["basic","cotton"]
  }
]);

console.log("Seeded T-SHIRTS");
await mongoose.disconnect();

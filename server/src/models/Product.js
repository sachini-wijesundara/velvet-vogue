import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    slug:  { type: String, required: true, unique: true },
    price: { type: Number, required: true },             // in LKR
    category: { type: String, index: true },             // e.g. "T-SHIRTS"
    images:   [{ type: String }],
    sizes:    [{ type: String }],                        // ["S","M","L","XL"]
    description: String,
    isNew: { type: Boolean, default: false },            // badge
    tags:  [{ type: String }],                           // ["graphic","cotton"]
  },
  { timestamps: true }
);

ProductSchema.index({ title: "text", tags: "text" });

export default mongoose.model("Product", ProductSchema);

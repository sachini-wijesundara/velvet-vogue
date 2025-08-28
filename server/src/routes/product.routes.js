import express from "express";
import Product from "../models/Product.js";
const router = express.Router();

/**
 * Query params:
 * q, category, min, max, sort (new|price_asc|price_desc), page, limit
 */
router.get("/", async (req, res) => {
  const {
    q,
    category,
    min,
    max,
    sort = "new",
    page = 1,
    limit = 12,
  } = req.query;

  const filter = {};
  if (category) filter.category = category;
  if (min || max) filter.price = {};
  if (min) filter.price.$gte = Number(min);
  if (max) filter.price.$lte = Number(max);
  if (q) filter.$text = { $search: q };

  const sortMap = {
    new:        { createdAt: -1 },
    price_asc:  { price: 1 },
    price_desc: { price: -1 },
  };

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Product.find(filter).sort(sortMap[sort] || sortMap.new).skip(skip).limit(Number(limit)),
    Product.countDocuments(filter),
  ]);

  res.json({ data: items, total, page: Number(page), limit: Number(limit) });
});

// single product by slug or id
router.get("/:idOrSlug", async (req, res) => {
  const { idOrSlug } = req.params;
  const p = await Product.findOne({ slug: idOrSlug }) || await Product.findById(idOrSlug);
  if (!p) return res.status(404).json({ message: "Not found" });
  res.json(p);
});

export default router;

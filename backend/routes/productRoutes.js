import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

// ✅ GET all products
router.get("/", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

// ✅ POST new product (for admin)
router.post("/", async (req, res) => {
  const { name, price, image } = req.body;
  const product = new Product({ name, price, image });
  await product.save();
  res.json(product);
});

export default router;

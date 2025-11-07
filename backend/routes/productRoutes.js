import express from "express";
import Product from "../models/Product.js";

const router = express.Router();

router.get("/", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (error) {
    res.status(500).json({ error: "Failed to fetch products" });
  }
});

router.post("/", async (req, res) => {
  try {
    const { name, price, image, description, qty } = req.body;

    if (!name || !price || !description || !qty) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const product = new Product({
      name,
      price,
      image,
      description,
      qty,
    });

    await product.save();
    res.json({ message: "✅ Product added successfully", product });
  } catch (error) {
    console.error("❌ Error adding product:", error);
    res.status(500).json({ message: "Failed to add product" });
  }
});
router.get("/dashboard", async (req, res) => {
  try {
    const products = await Product.find();
    res.json(products);
  } catch (err) {
    console.error("Error loading dashboard data:", err);
    res.status(500).json({ message: "Failed to load dashboard" });
  }
});

export default router;

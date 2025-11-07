import express from "express";
import Cart from "../models/Cart.js";

const router = express.Router();

// ✅ Add or update cart item
router.post("/", async (req, res) => {
  try {
    const { productId, name, price, qty } = req.body;

    let existingItem = await Cart.findOne({ productId });

    if (existingItem) {
      existingItem.qty += qty;

      if (existingItem.qty <= 0) {
        await existingItem.deleteOne();
      } else {
        await existingItem.save();
      }
    } else if (qty > 0) {
      await Cart.create({ productId, name, price, qty: 1 });
    }

    const items = await Cart.find();
    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    res.json({ items, total });
  } catch (error) {
    console.error("❌ Cart Add Error:", error);
    res.status(500).json({ error: "Error adding to cart" });
  }
});

// ✅ Get all cart items + total
router.get("/", async (req, res) => {
  try {
    const items = await Cart.find();
    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    res.json({ items, total });
  } catch (error) {
    res.status(500).json({ error: "Error fetching cart" });
  }
});


// ✅ Delete by productId (must come first)
router.delete("/product/:productId", async (req, res) => {
  try {
    const deleted = await Cart.deleteOne({ productId: req.params.productId });
    if (deleted.deletedCount === 0) {
      return res.status(404).json({ error: "Item not found" });
    }

    const items = await Cart.find();
    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    res.json({ message: "Item removed", items, total });
  } catch (error) {
    console.error("Error deleting by productId:", error);
    res.status(500).json({ error: "Failed to delete item" });
  }
});

// ✅ Delete by _id (fallback)
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Cart.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Item not found" });
    }

    const items = await Cart.find();
    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0);
    res.json({ message: "Item removed", items, total });
  } catch (error) {
    res.status(500).json({ error: "Error deleting item" });
  }
});

// ✅ Checkout mock route
router.post("/checkout", async (req, res) => {
  try {
    const { cartItems, name, email } = req.body;
    const total = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

    await Cart.deleteMany({});

    res.json({
      name,
      email,
      total,
      timestamp: new Date(),
      message: "Checkout successful!",
    });
  } catch (error) {
    res.status(500).json({ error: "Checkout failed" });
  }
});

export default router;

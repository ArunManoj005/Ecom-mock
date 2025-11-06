import express from "express";
const router = express.Router();

let cart = [];

// GET cart
router.get("/", (req, res) => {
  const total = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  res.json({ items: cart, total });
});

// POST add to cart
router.post("/", (req, res) => {
  const { productId, qty, name, price } = req.body;
  const existing = cart.find((i) => i.productId === productId);
  if (existing) existing.qty += qty;
  else cart.push({ productId, name, price, qty });
  res.json(cart);
});

// DELETE remove from cart
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  cart = cart.filter((i) => i.productId !== parseInt(id));
  res.json(cart);
});

// POST checkout
router.post("/checkout", (req, res) => {
  const total = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const receipt = {
    total,
    timestamp: new Date().toISOString(),
    items: cart,
  };
  cart = []; // clear cart
  res.json(receipt);
});

export default router;

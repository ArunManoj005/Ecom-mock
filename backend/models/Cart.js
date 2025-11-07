import mongoose from "mongoose";

const cartSchema = new mongoose.Schema({
  productId: {
    type: String,
    required: true,
    unique: true, // ✅ prevents duplicate items in the cart
  },
  name: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  qty: {
    type: Number,
    default: 1,
    min: 1,
  },
  image: {
    type: String,
  },
});

export default mongoose.model("Cart", cartSchema);

import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  image: { type: String },
  description: { type: String, required: true },
  qty: { type: Number, default: 1, min: 0 },

  buyers: [
    {
      name: String,
      email: String,
      quantity: Number,
      date: { type: Date, default: Date.now },
    },
  ],
});

export default mongoose.model("Product", productSchema);

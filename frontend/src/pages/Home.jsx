import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5000/api/products")
      .then(res => setProducts(res.data));
  }, []);

  const addToCart = async (product) => {
    const res = await axios.post("http://localhost:5000/api/cart", {
      productId: product.id,
      name: product.name,
      price: product.price,
      qty: 1
    });
    setCart(res.data);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col items-center py-10">
      <h1 className="text-3xl font-bold mb-8">🛍️ Products</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 max-w-6xl w-full px-4">
        {products.map((p) => (
          <div key={p.id} className="bg-white border border-gray-200 rounded-xl shadow-sm hover:shadow-md transition p-5 text-center">
            <h2 className="font-semibold text-lg mb-2">{p.name}</h2>
            <p className="text-gray-600 mb-4">${p.price}</p>
            <button
              onClick={() => addToCart(p)}
              className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Add to Cart
            </button>
          </div>
        ))}
      </div>

      
      <div className="mt-12 w-full max-w-md bg-white p-6 rounded-xl shadow-md">
  <h2 className="text-xl font-semibold mb-4">🛒 Cart</h2>

  {cart.length === 0 ? (
    <p className="text-gray-500">No items in cart</p>
  ) : (
    <>
      <ul className="space-y-2">
        {cart.map((item) => (
          <li key={item.productId} className="flex justify-between border-b pb-2">
            <span>{item.name} × {item.qty}</span>
            <span>${item.price * item.qty}</span>
          </li>
        ))}
      </ul>

      {/* ✅ Proceed to Checkout Button */}
      <Link to="/checkout">
        <button className="mt-4 w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
          Proceed to Checkout
        </button>
      </Link>
    </>
  )}
</div>
    </div>
  );
}

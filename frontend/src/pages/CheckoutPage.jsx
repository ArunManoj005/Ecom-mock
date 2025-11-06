import { useState } from "react";
import axios from "axios";

export default function CheckoutPage() {
  const [receipt, setReceipt] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    setLoading(true);
    const res = await axios.post("http://localhost:5000/api/cart/checkout");
    setReceipt(res.data);
    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-gray-800">
      <div className="bg-white shadow-lg rounded-xl p-8 w-full max-w-md">
        <h1 className="text-2xl font-bold mb-6 text-center">Checkout</h1>

        {!receipt ? (
          <>
            <p className="text-center mb-6">Click below to complete checkout</p>
            <button
              onClick={handleCheckout}
              className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 transition"
              disabled={loading}
            >
              {loading ? "Processing..." : "Complete Checkout"}
            </button>
          </>
        ) : (
          <div className="text-center">
            <h2 className="text-xl font-semibold mb-2">✅ Payment Successful!</h2>
            <p className="text-gray-700">Total: ${receipt.total}</p>
            <p className="text-gray-500 text-sm">Date: {new Date(receipt.timestamp).toLocaleString()}</p>
          </div>
        )}
      </div>
    </div>
  );
}

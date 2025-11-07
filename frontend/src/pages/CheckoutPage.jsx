import { useEffect, useState } from "react";
import axios from "axios";
import { FaTrash } from "react-icons/fa";

export default function CheckoutPage() {
    const [cart, setCart] = useState([]);
    const [total, setTotal] = useState(0);
    const [form, setForm] = useState({ name: "", email: "" });
    const [orderPlaced, setOrderPlaced] = useState(false);
    useEffect(() => {
        axios
            .get("http://localhost:5000/api/cart")
            .then((res) => {
                setCart(res.data.items);
                setTotal(res.data.total);
            })
            .catch((err) => console.error("Error fetching cart:", err));
    }, []);

    const updateQty = async (productId, change) => {
        try {
            const itemToUpdate = cart.find((i) => i.productId === productId);
            if (!itemToUpdate) return;
            if (itemToUpdate.qty + change < 1) return;

            const updated = cart.map((item) =>
                item.productId === productId
                    ? { ...item, qty: item.qty + change }
                    : item
            );
            setCart(updated);
            await axios.post("http://localhost:5000/api/cart", {
                productId,
                name: itemToUpdate.name,
                price: itemToUpdate.price,
                qty: change,
            });

            // Refresh data
            const res = await axios.get("http://localhost:5000/api/cart");
            setCart(res.data.items);
            setTotal(res.data.total);
        } catch (err) {
            console.error("Error updating quantity:", err);
        }
    };

    const removeItem = async (id) => {
        try {
            await axios.delete(`http://localhost:5000/api/cart/${id}`);
            const res = await axios.get("http://localhost:5000/api/cart");
            setCart(res.data.items);
            setTotal(res.data.total);
        } catch (err) {
            console.error("Error deleting item:", err);
        }
    };

    const handleCheckout = async () => {
        const res = await axios.post("http://localhost:5000/api/cart/checkout", {
            cartItems: cart,
            name: form.name,
            email: form.email,
        });
        setOrderPlaced(res.data);
    };

    if (orderPlaced) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-green-50 px-4">
                <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-lg text-center">
                    <div className="flex justify-center mb-4">
                        <div className="bg-green-100 p-4 rounded-full">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                className="w-10 h-10 text-green-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                                strokeWidth={2}
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    d="M9 12l2 2l4 -4m6 2a9 9 0 1 1-18 0a9 9 0 0 1 18 0z"
                                />
                            </svg>
                        </div>
                    </div>

                    <h1 className="text-2xl font-bold text-gray-800 mb-2">
                        Order Confirmed!
                    </h1>
                    <p className="text-gray-500 mb-6">
                        Thank you for your purchase. Your order has been successfully placed.
                    </p>

                    <div className="bg-gray-50 rounded-xl p-5 text-left space-y-3 mb-6">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Order Number</span>
                            <span className="font-semibold text-gray-800">
                                #{Math.floor(Math.random() * 900000) + 100000}
                            </span>
                        </div>
                        <div>
                            <p className="text-gray-600 mb-1">Customer</p>
                            <p className="font-semibold text-gray-800">{form.name}</p>
                            <p className="text-gray-500 text-sm">{form.email}</p>
                        </div>
                        <div className="border-t pt-3">
                            <p className="text-gray-600">Total Amount</p>
                            <p className="text-lg font-bold text-gray-800">
                                ${orderPlaced.total}
                            </p>
                        </div>
                    </div>

                    <div className="bg-blue-50 text-blue-700 text-sm p-3 rounded-lg mb-6">
                        📩 A confirmation email has been sent to <b>{form.email}</b>.
                    </div>

                    <div className="flex justify-between gap-4">
                        <a
                            href="/"
                            className="flex-1 border border-gray-300 py-2 rounded-lg text-gray-700 font-medium hover:bg-gray-100"
                        >
                            ← Continue Shopping
                        </a>
                        <button className="flex-1 bg-blue-600 text-white py-2 rounded-lg font-medium hover:bg-blue-700">
                            Track Order
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50 px-6 py-10">
            <a
                href="/"
                className="fixed top-6 left-6 flex items-center gap-2 px-4 py-2 bg-white text-gray-700 rounded-full shadow hover:bg-gray-100 transition z-50"
            >
                <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="w-5 h-5"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
                Back
            </a>

            <div className="max-w-6xl mx-auto">
                <div className="flex justify-between items-center mb-8">
                    <h1 className="text-3xl font-semibold text-gray-800">Your Cart</h1>
                    <p className="text-gray-500">{cart.length} items in your cart</p>
                </div>

                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2 space-y-5">
                        {cart.map((item) => (
                            <div
                                key={item.productId}
                                className="flex items-center justify-between bg-white p-5 rounded-xl shadow-sm"
                            >
                                <div className="flex items-center gap-4">
                                    {item.image && (
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            className="w-20 h-20 rounded-lg object-cover"
                                        />
                                    )}
                                    <div>
                                        <h2 className="font-semibold text-lg text-gray-800">
                                            {item.name}
                                        </h2>
                                        <p className="text-gray-500 text-sm">Accessories</p>
                                    </div>
                                </div>

                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2">
                                        <button
                                            onClick={() => updateQty(item.productId, -1)}
                                            className="bg-gray-200 px-3 py-1 rounded-md hover:bg-gray-300"
                                        >
                                            −
                                        </button>
                                        <span className="font-medium">{item.qty}</span>
                                        <button
                                            onClick={() => updateQty(item.productId, 1)}
                                            className="bg-gray-200 px-3 py-1 rounded-md hover:bg-gray-300"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <p className="font-semibold text-gray-800">
                                        ${item.price * item.qty}
                                    </p>
                                    <button
                                        onClick={() => removeItem(item._id)}
                                        className="text-red-500 hover:text-red-700"
                                        title="Remove item"
                                    >
                                        <FaTrash />
                                    </button>

                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="bg-white p-6 rounded-xl shadow-md h-fit">
                        <h2 className="text-lg font-semibold text-gray-800 mb-4">
                            Order Summary
                        </h2>
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Subtotal</span>
                            <span className="font-medium text-gray-800">${total}</span>
                        </div>
                        <div className="flex justify-between mb-2">
                            <span className="text-gray-600">Shipping</span>
                            <span className="text-green-600 font-medium">Free</span>
                        </div>
                        <hr className="my-3" />
                        <div className="flex justify-between text-lg font-semibold mb-6">
                            <span>Total</span>
                            <span>${total}</span>
                        </div>

                        <div className="space-y-3 mb-4">
                            <input
                                type="text"
                                placeholder="Name"
                                className="border rounded-md w-full px-3 py-2 focus:ring-2 focus:ring-purple-500"
                                value={form.name}
                                onChange={(e) => setForm({ ...form, name: e.target.value })}
                            />
                            <input
                                type="email"
                                placeholder="Email"
                                className="border rounded-md w-full px-3 py-2 focus:ring-2 focus:ring-purple-500"
                                value={form.email}
                                onChange={(e) => setForm({ ...form, email: e.target.value })}
                            />
                        </div>

                        {form.name.trim() !== "" && form.email.trim() !== "" ? (
                            <button
                                onClick={handleCheckout}
                                className="w-full bg-purple-600 text-white py-3 rounded-lg font-medium hover:bg-purple-700 transition"
                            >
                                Proceed to Checkout
                            </button>
                        ) : (
                            <button
                                disabled
                                className="w-full bg-gray-300 text-gray-500 py-3 rounded-lg font-medium cursor-not-allowed"
                            >
                                Enter Name & Email to Continue
                            </button>
                        )}

                    </div>
                </div>
            </div>
        </div>
    );
}

import { useState, useEffect } from "react";
import axios from "axios";

export default function AdminPage() {
    const [form, setForm] = useState({
        name: "",
        price: "",
        description: "",
        qty: "",
    });
    const [image, setImage] = useState("");
    const [uploading, setUploading] = useState(false);
    const [preview, setPreview] = useState(null);

    const [products, setProducts] = useState([]);
    const [expanded, setExpanded] = useState(null);

    const fetchProducts = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/products/dashboard");
            setProducts(res.data);
        } catch (err) {
            console.error("Error fetching products:", err);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, []);

    const handleImageUpload = async (e) => {
        const file = e.target.files[0];
        if (!file) return;

        setPreview(URL.createObjectURL(file));
        const formData = new FormData();
        formData.append("image", file);
        setUploading(true);

        try {
            const res = await axios.post("http://localhost:5000/api/upload", formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setImage(res.data.url);
        } catch (err) {
            console.error(err);
            alert("Image upload failed");
        } finally {
            setUploading(false);
        }
    };

    const addProduct = async (e) => {
        e.preventDefault();
        try {
            await axios.post("http://localhost:5000/api/products", {
                ...form,
                image,
            });
            alert("✅ Product added successfully!");
            setForm({ name: "", price: "", description: "", qty: "" });
            setImage("");
            setPreview(null);
            fetchProducts();
        } catch (err) {
            console.error(err);
            alert("Error adding product");
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-b from-gray-50 to-purple-50 flex flex-col items-center py-10">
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

            <h1 className="text-3xl font-bold mb-8 text-gray-800">
                Admin — Add Product
            </h1>

            <form
                onSubmit={addProduct}
                className="bg-white p-8 rounded-2xl shadow-lg w-[400px] space-y-4 mb-10"
            >
                <div>
                    <label className="block text-gray-600 text-sm mb-1">Product Name</label>
                    <input
                        type="text"
                        placeholder="Enter product name"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-600 text-sm mb-1">Price ($)</label>
                    <input
                        type="number"
                        placeholder="Enter price"
                        value={form.price}
                        onChange={(e) => setForm({ ...form, price: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-600 text-sm mb-1">Description</label>
                    <textarea
                        placeholder="Enter product description"
                        value={form.description}
                        onChange={(e) =>
                            setForm({ ...form, description: e.target.value })
                        }
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 h-24 resize-none focus:ring-2 focus:ring-purple-500 outline-none"
                        required
                    ></textarea>
                </div>

                <div>
                    <label className="block text-gray-600 text-sm mb-1">
                        Quantity in Stock
                    </label>
                    <input
                        type="number"
                        placeholder="Enter quantity"
                        min="1"
                        value={form.qty}
                        onChange={(e) => setForm({ ...form, qty: e.target.value })}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 outline-none"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-600 text-sm mb-1">Product Image</label>
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                    {uploading && (
                        <p className="text-purple-600 text-sm mt-2">Uploading image...</p>
                    )}
                    {preview && (
                        <img
                            src={preview}
                            alt="Preview"
                            className="w-32 h-32 object-cover rounded-lg mt-3 mx-auto border"
                        />
                    )}
                </div>

                <button
                    type="submit"
                    className="w-full bg-purple-600 text-white py-2 rounded-lg font-semibold hover:bg-purple-700 transition"
                    disabled={uploading}
                >
                    {uploading ? "Uploading..." : "Add Product"}
                </button>
            </form>

            <div className="max-w-5xl w-full px-6">
                <h2 className="text-2xl font-semibold mb-6 text-gray-800 text-center">
                    All Products
                </h2>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((p) => (
                        <div
                            key={p._id}
                            className="bg-white rounded-xl shadow hover:shadow-lg transition cursor-pointer overflow-hidden"
                        >
                            {p.image && (
                                <img
                                    src={p.image}
                                    alt={p.name}
                                    className="w-full h-48 object-cover"
                                    onClick={() =>
                                        setExpanded(expanded === p._id ? null : p._id)
                                    }
                                />
                            )}
                            <div
                                className="p-4"
                                onClick={() => setExpanded(expanded === p._id ? null : p._id)}
                            >
                                <h3 className="font-semibold text-lg text-gray-800">{p.name}</h3>
                                <p className="text-sm text-gray-500 mb-2">{p.description}</p>
                                <div className="flex justify-between text-sm text-gray-600">
                                    <span>${p.price}</span>
                                    <span>Stock: {p.qty}</span>
                                </div>
                                <p className="text-sm text-gray-500 mt-1">
                                    Total Sales: <b>{p.buyers?.length || 0}</b>
                                </p>
                            </div>

                            {expanded === p._id && (
                                <div className="border-t px-4 py-3 bg-gray-50 text-sm text-gray-700">
                                    {p.buyers?.length > 0 ? (
                                        <ul className="space-y-2">
                                            {p.buyers.map((b, i) => (
                                                <li
                                                    key={i}
                                                    className="p-2 bg-white border rounded-lg shadow-sm"
                                                >
                                                    <p className="font-medium">{b.name}</p>
                                                    <p className="text-xs text-gray-500">{b.email}</p>
                                                    <p className="text-xs text-gray-400">
                                                        Qty: {b.quantity} |{" "}
                                                        {new Date(b.date).toLocaleDateString()}
                                                    </p>
                                                </li>
                                            ))}
                                        </ul>
                                    ) : (
                                        <p>No sales yet.</p>
                                    )}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

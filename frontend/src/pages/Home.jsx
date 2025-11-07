import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { ShoppingBag, Search } from "lucide-react";

export default function Home() {
    const [products, setProducts] = useState([]);
    const [cartCount, setCartCount] = useState(0);
    const [quantities, setQuantities] = useState({});
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        axios
            .get("http://localhost:5000/api/products")
            .then((res) => setProducts(res.data))
            .catch((err) => console.error("Error fetching products:", err));

        axios
            .get("http://localhost:5000/api/cart")
            .then((res) => setCartCount(res.data.items.length))
            .catch(() => { });
    }, []);

    const handleQtyChange = (id, delta) => {
        setQuantities((prev) => ({
            ...prev,
            [id]: Math.max(1, (prev[id] || 1) + delta),
        }));
    };

    const addToCart = async (product) => {
        const qty = quantities[product._id] || 1;
        await axios.post("http://localhost:5000/api/cart", {
            productId: product._id,
            name: product.name,
            price: product.price,
            qty,
        });
        setCartCount((prev) => prev + 1);
    };

    const filteredProducts = products.filter((p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-gradient-to-b from-pink-100 via-purple-100 to-white text-gray-800">
            <header className="flex justify-between items-center px-10 py-6 shadow-sm bg-white sticky top-0 z-50">
                <div className="flex items-center gap-2">
                    <div className="bg-purple-600 text-white p-2 rounded-xl">
                        <ShoppingBag size={20} />
                    </div>
                    <h1 className="font-bold text-xl text-gray-900">Nexora</h1>
                </div>
                <div className="relative w-80 mx-auto hidden md:block">
                    <input
                        type="text"
                        placeholder="Search for products..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="w-full border border-gray-300 rounded-full pl-10 pr-4 py-2 text-sm
                 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-400
                 hover:border-purple-400 focus-visible:outline-none transition-all duration-200"
                    />
                    <Search
                        size={18}
                        className="absolute top-2.5 left-3 text-gray-400 pointer-events-none"
                    />
                </div>

                <Link
                    to="/checkout"
                    className="relative flex items-center hover:text-purple-600 transition"
                >
                    <ShoppingBag size={26} />
                    {cartCount > 0 && (
                        <span className="absolute -top-2 -right-2 bg-purple-600 text-white text-xs font-semibold rounded-full px-2">
                            {cartCount}
                        </span>
                    )}
                </Link>
                <Link
                    to="/admin"
                    className="ml-6 px-4 py-2 border border-purple-600 text-purple-600 rounded-full text-sm font-medium hover:bg-purple-600 hover:text-white transition duration-200"
                >
                    Admin
                </Link>

            </header>
            <section className="text-center py-12">
                <button className="px-6 py-2 bg-purple-100 text-purple-700 rounded-full text-sm font-medium mb-4">
                    ✨ Discover Our Collection
                </button>
            </section>
            <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-8 px-8 pb-16">
                {filteredProducts.length > 0 ? (
                    filteredProducts.map((p) => (
                        <div
                            key={p._id}
                            className="bg-white rounded-2xl shadow-md hover:shadow-lg hover:-translate-y-1 transition-all duration-300 overflow-hidden flex flex-col"
                        >
                            <div className="relative overflow-hidden">
                                {p.image && (
                                    <img
                                        src={p.image}
                                        alt={p.name}
                                        className="w-full h-64 object-cover transform hover:scale-105 transition-transform duration-500"
                                    />
                                )}
                                {p.tag && (
                                    <span className="absolute top-3 right-3 bg-purple-600 text-white text-xs px-3 py-1 rounded-full">
                                        {p.tag}
                                    </span>
                                )}
                            </div>

                            <div className="p-6 flex flex-col flex-1 justify-between">
                                <div>
                                    <h3 className="text-lg font-semibold text-gray-800 mb-1">
                                        {p.name}
                                    </h3>
                                    <p className="text-gray-500 text-sm mb-4">
                                        {p.description ||
                                            "Stylish and comfortable fashion essentials."}
                                    </p>
                                </div>
                                <div className="flex items-center justify-between mt-auto">
                                    <p className="text-lg font-semibold text-gray-900">
                                        ${p.price}
                                    </p>
                                    <button
                                        onClick={() => addToCart(p)}
                                        className="flex items-center gap-2 bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
                                    >
                                        <ShoppingBag size={16} />
                                        <span className="text-sm font-medium">Add</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <p className="text-center col-span-3 text-gray-500">
                        No products found for “{searchTerm}”
                    </p>
                )}
            </div>
        </div>
    );
}

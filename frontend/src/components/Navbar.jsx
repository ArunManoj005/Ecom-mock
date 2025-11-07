import { Link } from "react-router-dom";
import { FaShoppingCart } from "react-icons/fa";

export default function Navbar({ cartCount }) {
  return (
    <nav className="w-full bg-white shadow-sm py-4 px-8 flex justify-between items-center sticky top-0 z-10">
      <Link to="/" className="text-2xl font-bold text-blue-600">
        🛍️ EcomStore
      </Link>

      <Link to="/cart" className="relative">
        <FaShoppingCart className="text-2xl text-gray-700" />
        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
            {cartCount}
          </span>
        )}
      </Link>
    </nav>
  );
}

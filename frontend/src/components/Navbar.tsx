import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-10">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/"className="text-xl font-semibold text-gray-800">InventoryApp</Link>

        <div className="flex gap-6">
          <Link
            to="/products"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            Products
          </Link>
          <Link
            to="/categories"
            className="text-gray-600 hover:text-blue-600 transition"
          >
            Categories
          </Link>
        </div>
      </div>
    </nav>
  );
}
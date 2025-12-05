import './App.css'

import { Link } from "react-router-dom";

export default function App() {
  return (
    <div className="flex flex-col items-center text-center py-20 px-6">

      {/* Hero Title */}
      <h1 className="text-5xl font-bold mb-4 text-gray-800">
        Inventory Management
      </h1>

      {/* Subheading */}
      <p className="text-lg text-gray-600 max-w-xl mb-10">
        A simple and efficient way to manage your products and categories.
      </p>

      {/* Buttons */}
      <div className="flex gap-4">
        <Link
          to="/products"
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg shadow transition"
        >
          Manage Products
        </Link>

        <Link
          to="/categories"
          className="px-6 py-3 bg-gray-800 hover:bg-black text-white rounded-lg shadow transition"
        >
          Manage Categories
        </Link>
      </div>

      {/* Illustration (optional, subtle) */}
      <div className="mt-16 opacity-70">
        <svg
          width="260"
          height="160"
          viewBox="0 0 260 160"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="mx-auto"
        >
          <rect x="10" y="20" width="240" height="120" rx="12" fill="#f3f4f6" />
          <rect x="30" y="45" width="70" height="10" rx="5" fill="#d1d5db" />
          <rect x="30" y="70" width="150" height="10" rx="5" fill="#e5e7eb" />
          <rect x="30" y="95" width="100" height="10" rx="5" fill="#e5e7eb" />
          <circle cx="200" cy="95" r="18" fill="#d1d5db" />
        </svg>
      </div>
    </div>
  );
}


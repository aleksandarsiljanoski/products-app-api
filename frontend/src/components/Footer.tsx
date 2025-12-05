export default function Footer() {
  return (
    <footer className="w-full bg-gray-100 py-4 mt-auto">
      <div className="text-center text-gray-500 text-sm">
        © {new Date().getFullYear()} InventoryApp. All rights reserved.
      </div>
    </footer>
  );
}
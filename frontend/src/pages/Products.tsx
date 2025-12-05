import { useEffect, useState } from "react";
import { getCategories } from "../services/categoryService";
import {
    getProducts,
    createProduct,
    updateProduct,
    deleteProduct,
} from "../services/productService";

interface Category {
    id: number;
    name: string;
}

interface Product {
    id: number;
    barcode: string;
    name: string;
    description: string;
    price: number;
    categoryId: number;
}

export default function Products() {
    const [products, setProducts] = useState<Product[]>([]);
    const [form, setForm] = useState({
        barcode: "",
        name: "",
        description: "",
        price: "",
        categoryId: "",
    });
    const [editingId, setEditingId] = useState<number | null>(null);

    const [categories, setCategories] = useState<Category[]>([]);

    useEffect(() => {
        loadCategories();
        load();
    }, []);

    async function loadCategories() {
        try {
            const data = await getCategories();
            setCategories(data);
        } catch (err) {
            console.error(err);
        }
    }

    async function load() {
        const data = await getProducts();
        setProducts(data);
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        setForm({ ...form, [e.target.name]: e.target.value });
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        const productData = {
            barcode: form.barcode,
            name: form.name,
            description: form.description,
            price: parseFloat(form.price),
            categoryId: parseInt(form.categoryId),
        };

        if (editingId) {
            await updateProduct(editingId, productData);
            setEditingId(null);
        } else {
            await createProduct(productData);
        }

        setForm({ barcode: "", name: "", description: "", price: "", categoryId: "" });
        load();
    }

    async function handleEdit(product: Product) {
        setEditingId(product.id);
        setForm({
            barcode: product.barcode,
            name: product.name,
            description: product.description,
            price: product.price.toString(),
            categoryId: product.categoryId.toString(),
        });
    }

    async function handleDelete(id: number) {
        await deleteProduct(id);
        load();
    }

    function getCategoryName(id: number) {
        const category = categories.find((c) => c.id === id);
        return category ? category.name : "Unknown";
    }

    return (
        <div className="max-w-5xl mx-auto p-6">
            <h1 className="text-3xl font-semibold mb-6 text-slate-800 text-center">
                Products
            </h1>

            <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 mb-10 bg-white p-6 rounded-2xl shadow max-w-6xl mx-auto"
            >
                <input
                    name="barcode"
                    placeholder="Barcode"
                    value={form.barcode}
                    onChange={handleChange}
                    className="border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
                />

                <input
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    className="border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
                />

                <input
                    name="description"
                    placeholder="Description"
                    value={form.description}
                    onChange={handleChange}
                    className="border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
                />

                <input
                    name="price"
                    placeholder="Price"
                    type="number"
                    value={form.price}
                    onChange={handleChange}
                    className="border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
                />

                <select
                    name="categoryId"
                    value={form.categoryId}
                    onChange={handleChange}
                    className="border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none"
                >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                        <option key={cat.id} value={cat.id}>
                            {cat.name}
                        </option>
                    ))}
                </select>

                <div className="col-span-5 flex justify-center gap-4 mt-4">
                    <button
                        type="submit"
                        className="px-5 py-2 text-md bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
                    >
                        {editingId ? "Update Product" : "Add Product"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            onClick={() => {
                                setEditingId(null);
                                setForm({
                                    barcode: "",
                                    name: "",
                                    description: "",
                                    price: "",
                                    categoryId: "",
                                });
                            }}
                            className="px-5 py-2 text-md bg-slate-400 text-white rounded-xl shadow hover:bg-slate-500 transition"
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            {/* Table */}
            <div className="overflow-hidden rounded-2xl shadow">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-slate-100 text-slate-700">
                            <th className="p-3">Barcode</th>
                            <th className="p-3">Name</th>
                            <th className="p-3">Description</th>
                            <th className="p-3">Price</th>
                            <th className="p-3">Category</th>
                            <th className="p-3">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {products.map((p, i) => (
                            <tr
                                key={p.id}
                                className={`border-t ${i % 2 === 0 ? "bg-white" : "bg-slate-50"
                                    } hover:bg-slate-100 transition`}
                            >
                                <td className="p-3">{p.barcode}</td>
                                <td className="p-3">{p.name}</td>
                                <td className="p-3">{p.description}</td>
                                <td className="p-3">${p.price}</td>
                                <td className="p-3">{getCategoryName(p.categoryId)}</td>
                                <td className="p-3 flex gap-2">
                                    <button
                                        onClick={() => handleEdit(p)}
                                        className="px-3 py-1 rounded-lg bg-blue-500 text-white hover:bg-blue-600 transition"
                                    >
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => handleDelete(p.id)}
                                        className="px-3 py-1 rounded-lg bg-rose-500 text-white hover:bg-rose-600 transition"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
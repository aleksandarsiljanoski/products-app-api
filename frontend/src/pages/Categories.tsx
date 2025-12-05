import { useEffect, useState } from "react";
import {
    getCategories,
    createCategory,
    updateCategory,
    deleteCategory,
} from "../services/categoryService";

export default function Categories() {
    const [categories, setCategories] = useState<any[]>([]);
    const [name, setName] = useState("");
    const [editingId, setEditingId] = useState<number | null>(null);

    useEffect(() => {
        loadData();
    }, []);

    async function loadData() {
        const data = await getCategories();
        setCategories(data);
    }

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();

        const category = { name };

        if (editingId) {
            await updateCategory(editingId, category);
            setEditingId(null);
        } else {
            await createCategory(category);
        }

        setName("");
        loadData();
    }

    function startEdit(category: any) {
        setEditingId(category.id);
        setName(category.name);
    }

    async function handleDelete(id: number) {
        await deleteCategory(id);
        loadData();
    }

    return (
        <div className="max-w-3xl mx-auto p-8">

            {/* Title */}
            <h1 className="text-3xl font-semibold mb-8 text-center text-slate-800">
                Categories
            </h1>

            {/* Form */}
            <form
                onSubmit={handleSubmit}
                className="bg-white p-6 rounded-2xl shadow mb-10"
            >
                <input
                    type="text"
                    placeholder="Category name"
                    className="w-full border border-slate-300 p-3 rounded-xl focus:ring-2 focus:ring-blue-400 outline-none mb-4"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

                <div className="flex justify-center gap-4 mt-2">
                    <button
                        type="submit"
                        className="px-5 py-2 text-md bg-blue-600 text-white rounded-xl shadow hover:bg-blue-700 transition"
                    >
                        {editingId ? "Update Category" : "Add Category"}
                    </button>

                    {editingId && (
                        <button
                            type="button"
                            className="px-5 py-2 text-md bg-slate-400 text-white rounded-xl shadow hover:bg-slate-500 transition"
                            onClick={() => {
                                setEditingId(null);
                                setName("");
                            }}
                        >
                            Cancel
                        </button>
                    )}
                </div>
            </form>

            {/* Category list */}
            <ul className="space-y-3">
                {categories.map((category) => (
                    <li
                        key={category.id}
                        className="p-4 bg-white rounded-xl shadow flex justify-between items-center"
                    >
                        <span className="text-slate-700 font-medium">
                            {category.name}
                        </span>

                        <div className="space-x-2">
                            <button
                                className="px-4 py-1.5 bg-blue-500 text-white rounded-xl hover:bg-blue-600 transition"
                                onClick={() => startEdit(category)}
                            >
                                Edit
                            </button>

                            <button
                                className="px-4 py-1.5 bg-rose-500 text-white rounded-xl hover:bg-rose-600 transition"
                                onClick={() => handleDelete(category.id)}
                            >
                                Delete
                            </button>
                        </div>
                    </li>
                ))}
            </ul>
        </div>
    );
}
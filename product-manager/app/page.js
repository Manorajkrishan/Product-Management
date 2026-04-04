"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { EditProductModal } from "@/components/EditProductModal";
import { ProductCard } from "@/components/ProductCard";
import { getProducts, saveProducts } from "@/utils/localStorage";

const SORT_OPTIONS = [
  { value: "default", label: "Order added" },
  { value: "name-asc", label: "Name (A–Z)" },
  { value: "name-desc", label: "Name (Z–A)" },
  { value: "price-asc", label: "Price (low → high)" },
  { value: "price-desc", label: "Price (high → low)" },
];

export default function HomePage() {
  const router = useRouter();
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("default");
  const [hydrated, setHydrated] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  useEffect(() => {
    queueMicrotask(() => {
      const list = getProducts();
      setProducts(list);

      const params = new URLSearchParams(window.location.search);
      const editId = params.get("edit");
      if (editId) {
        const p = list.find((x) => x.id === editId);
        if (p) setEditingProduct(p);
        router.replace("/", { scroll: false });
      }

      setHydrated(true);
    });
  }, [router]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => {
      const name = (p.name ?? "").toLowerCase();
      const desc = (p.description ?? "").toLowerCase();
      return name.includes(q) || desc.includes(q);
    });
  }, [products, query]);

  const displayed = useMemo(() => {
    const copy = [...filtered];
    switch (sortBy) {
      case "name-asc":
        copy.sort((a, b) => (a.name ?? "").localeCompare(b.name ?? "", undefined, { sensitivity: "base" }));
        break;
      case "name-desc":
        copy.sort((a, b) => (b.name ?? "").localeCompare(a.name ?? "", undefined, { sensitivity: "base" }));
        break;
      case "price-asc":
        copy.sort((a, b) => (Number(a.price) || 0) - (Number(b.price) || 0));
        break;
      case "price-desc":
        copy.sort((a, b) => (Number(b.price) || 0) - (Number(a.price) || 0));
        break;
      default:
        break;
    }
    return copy;
  }, [filtered, sortBy]);

  const refreshFromStorage = () => {
    setProducts(getProducts());
  };

  const openEdit = (id) => {
    const p = products.find((x) => x.id === id);
    if (p) setEditingProduct(p);
  };

  const handleDelete = (id) => {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    const updated = products.filter((x) => x.id !== id);
    saveProducts(updated);
    setProducts(updated);
    toast.success("Product removed");
  };

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
        <div className="mb-8 flex flex-col gap-4 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              Dashboard
            </h1>
            <p className="mt-1 max-w-xl text-slate-600 dark:text-slate-400">
              Manage your catalog — data stays in your browser (localStorage).
            </p>
          </div>
          <Link
            href="/add"
            className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:scale-105 hover:bg-sky-500"
          >
            Add product
          </Link>
        </div>

        {!hydrated ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">Loading…</p>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/80 px-6 py-16 text-center shadow-sm dark:border-slate-600 dark:bg-slate-900/50">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 dark:bg-slate-800">
              <svg className="h-7 w-7 text-slate-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
                />
              </svg>
            </div>
            <p className="text-lg font-semibold text-slate-800 dark:text-slate-100">No products yet.</p>
            <p className="mt-2 text-slate-600 dark:text-slate-400">Add your first product.</p>
            <Link
              href="/add"
              className="mt-8 inline-flex rounded-xl bg-sky-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:scale-105 hover:bg-sky-500"
            >
              Add product
            </Link>
          </div>
        ) : (
          <>
            <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-end">
              <div className="min-w-0 flex-1 sm:max-w-md">
                <label htmlFor="search" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Search
                </label>
                <input
                  id="search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search by name or description…"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                />
              </div>
              <div className="w-full sm:w-56">
                <label htmlFor="sort" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                  Sort
                </label>
                <select
                  id="sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 shadow-sm outline-none focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
                >
                  {SORT_OPTIONS.map((o) => (
                    <option key={o.value} value={o.value}>
                      {o.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {filtered.length === 0 ? (
              <p className="text-sm text-slate-600 dark:text-slate-400">
                No products match “{query.trim()}”. Try a different search.
              </p>
            ) : (
              <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
                {displayed.map((product) => (
                  <li key={product.id}>
                    <ProductCard product={product} onEdit={openEdit} onDelete={handleDelete} />
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>

      <EditProductModal
        product={editingProduct}
        open={Boolean(editingProduct)}
        onClose={() => setEditingProduct(null)}
        onSaved={refreshFromStorage}
      />
    </div>
  );
}

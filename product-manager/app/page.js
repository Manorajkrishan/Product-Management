"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import toast from "react-hot-toast";
import { ProductCard } from "@/components/ProductCard";
import { getProducts, saveProducts } from "@/utils/localStorage";

export default function HomePage() {
  const [products, setProducts] = useState([]);
  const [query, setQuery] = useState("");
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      setProducts(getProducts());
      setHydrated(true);
    });
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return products;
    return products.filter((p) => {
      const name = (p.name ?? "").toLowerCase();
      const desc = (p.description ?? "").toLowerCase();
      return name.includes(q) || desc.includes(q);
    });
  }, [products, query]);

  const handleDelete = (id) => {
    const p = products.find((x) => x.id === id);
    if (!p) return;
    const ok = window.confirm(`Delete “${p.name}”? This cannot be undone.`);
    if (!ok) return;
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
              Products
            </h1>
            <p className="mt-1 max-w-xl text-slate-600 dark:text-slate-400">
              Add, edit, or remove products. Data is stored in your browser (localStorage).
            </p>
          </div>
          <Link
            href="/add"
            className="inline-flex items-center justify-center rounded-xl bg-sky-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500"
          >
            Add product
          </Link>
        </div>

        <div className="mb-6">
          <label htmlFor="search" className="sr-only">
            Search products
          </label>
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by name or description…"
            className="w-full max-w-md rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          />
        </div>

        {!hydrated ? (
          <p className="text-sm text-slate-500 dark:text-slate-400">Loading…</p>
        ) : products.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 px-6 py-16 text-center dark:border-slate-600 dark:bg-slate-900/40">
            <p className="text-slate-600 dark:text-slate-300">No products yet.</p>
            <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
              Create your first product to see it here.
            </p>
            <Link
              href="/add"
              className="mt-6 inline-flex rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500"
            >
              Add product
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <p className="text-sm text-slate-600 dark:text-slate-400">
            No products match “{query.trim()}”. Try a different search.
          </p>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <li key={product.id}>
                <ProductCard product={product} onDelete={handleDelete} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

"use client";

import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { ProductForm } from "@/components/ProductForm";
import { getProducts, saveProducts } from "@/utils/localStorage";

export default function EditProductPage() {
  const params = useParams();
  const rawId = params?.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [notFound, setNotFound] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    queueMicrotask(() => {
      if (!id || typeof id !== "string") {
        setNotFound(true);
        setHydrated(true);
        return;
      }
      const list = getProducts();
      const p = list.find((x) => x.id === id);
      if (!p) {
        setNotFound(true);
      } else {
        setProduct(p);
      }
      setHydrated(true);
    });
  }, [id]);

  const handleSubmit = (payload) => {
    if (!id || typeof id !== "string") return;
    const list = getProducts();
    const idx = list.findIndex((x) => x.id === id);
    if (idx === -1) {
      toast.error("Product no longer exists");
      router.push("/");
      return;
    }
    const next = [...list];
    next[idx] = { ...next[idx], ...payload };
    saveProducts(next);
    toast.success("Product updated");
    router.push("/");
  };

  if (!hydrated) {
    return (
      <div className="flex-1 bg-slate-50 px-4 py-10 dark:bg-slate-950">
        <p className="mx-auto max-w-xl text-sm text-slate-500">Loading…</p>
      </div>
    );
  }

  if (notFound || !product) {
    return (
      <div className="flex-1 bg-slate-50 px-4 py-10 dark:bg-slate-950">
        <div className="mx-auto max-w-xl">
          <h1 className="text-xl font-semibold text-slate-900 dark:text-white">Product not found</h1>
          <p className="mt-2 text-slate-600 dark:text-slate-400">
            This product may have been deleted or the link is invalid.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500"
          >
            Back to products
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto max-w-xl px-4 py-8 sm:px-6 sm:py-10">
        <Link
          href="/"
          className="inline-flex text-sm font-medium text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
        >
          ← Back to products
        </Link>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Edit product</h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">Update fields and save your changes.</p>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/50">
          <ProductForm
            key={product.id}
            initialValues={{
              name: product.name,
              price: product.price,
              description: product.description ?? "",
              image: product.image ?? "",
            }}
            submitLabel="Save changes"
            onSubmit={handleSubmit}
          />
        </div>
      </div>
    </div>
  );
}

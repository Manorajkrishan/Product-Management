"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { ProductForm } from "@/components/ProductForm";
import { createId, getProducts, saveProducts } from "@/utils/localStorage";

export default function AddProductPage() {
  const router = useRouter();

  const handleSubmit = (payload) => {
    const list = getProducts();
    const next = [
      ...list,
      {
        id: createId(),
        ...payload,
      },
    ];
    saveProducts(next);
    toast.success("Product added");
    router.push("/");
  };

  return (
    <div className="flex-1 bg-slate-50 dark:bg-slate-950">
      <div className="mx-auto max-w-xl px-4 py-8 sm:px-6 sm:py-10">
        <Link
          href="/"
          className="inline-flex text-sm font-medium text-sky-700 hover:text-sky-600 dark:text-sky-400 dark:hover:text-sky-300"
        >
          ← Back to products
        </Link>
        <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
          Add product
        </h1>
        <p className="mt-1 text-slate-600 dark:text-slate-400">
          Fill in the details below. Add a picture by uploading a file or pasting an image URL.
        </p>
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-700 dark:bg-slate-900/50">
          <ProductForm submitLabel="Create product" onSubmit={handleSubmit} />
        </div>
      </div>
    </div>
  );
}

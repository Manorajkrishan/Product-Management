"use client";

import { useEffect, useRef } from "react";
import toast from "react-hot-toast";
import { ProductForm } from "@/components/ProductForm";
import { getProducts, saveProducts } from "@/utils/localStorage";

export function EditProductModal({ product, open, onClose, onSaved }) {
  const panelRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  useEffect(() => {
    if (open && panelRef.current) {
      const idle = requestAnimationFrame(() => {
        panelRef.current?.querySelector('input:not([type="hidden"])')?.focus?.();
      });
      return () => cancelAnimationFrame(idle);
    }
  }, [open, product?.id]);

  if (!open || !product) return null;

  const handleSubmit = (payload) => {
    const list = getProducts();
    const idx = list.findIndex((x) => x.id === product.id);
    if (idx === -1) {
      toast.error("Product no longer exists");
      onClose();
      onSaved?.();
      return;
    }
    const next = [...list];
    next[idx] = { ...next[idx], ...payload };
    saveProducts(next);
    toast.success("Product updated");
    onClose();
    onSaved?.();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center p-4 sm:items-center sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-product-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] transition dark:bg-black/70"
        aria-label="Close dialog"
        onClick={onClose}
      />
      <div
        ref={panelRef}
        className="relative flex max-h-[min(90vh,720px)] w-full max-w-lg flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-slate-600 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex shrink-0 items-start justify-between gap-4 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h2 id="edit-product-title" className="text-lg font-bold text-slate-900 dark:text-white">
              Edit product
            </h2>
            <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">Update details and save.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-800 dark:hover:bg-slate-800 dark:hover:text-slate-200"
            aria-label="Close"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto px-5 py-5">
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
            onCancel={onClose}
            cancelLabel="Cancel"
          />
        </div>
      </div>
    </div>
  );
}

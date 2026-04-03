"use client";

import { useState } from "react";
import toast from "react-hot-toast";

const initialFieldErrors = { name: "", price: "", image: "" };

function validateImageUrl(value) {
  const v = value.trim();
  if (!v) return "";
  try {
    const u = new URL(v);
    if (u.protocol !== "http:" && u.protocol !== "https:") {
      return "Image must be an http(s) URL";
    }
    return "";
  } catch {
    return "Enter a valid image URL";
  }
}

export function ProductForm({
  initialValues = { name: "", price: "", description: "", image: "" },
  onSubmit,
  submitLabel = "Save",
  isSubmitting: externalSubmitting,
}) {
  const [name, setName] = useState(initialValues.name ?? "");
  const [price, setPrice] = useState(
    initialValues.price !== undefined && initialValues.price !== ""
      ? String(initialValues.price)
      : ""
  );
  const [description, setDescription] = useState(initialValues.description ?? "");
  const [image, setImage] = useState(initialValues.image ?? "");
  const [errors, setErrors] = useState(initialFieldErrors);
  const [internalSubmitting, setInternalSubmitting] = useState(false);

  const isSubmitting = externalSubmitting ?? internalSubmitting;

  const handleSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = { ...initialFieldErrors };
    const trimmedName = name.trim();
    if (!trimmedName) nextErrors.name = "Name is required";

    const rawPrice = price.trim();
    if (!rawPrice) {
      nextErrors.price = "Price is required";
    } else {
      const n = Number(rawPrice);
      if (Number.isNaN(n) || n < 0) {
        nextErrors.price = "Enter a valid price (0 or greater)";
      }
    }

    const imgErr = validateImageUrl(image);
    if (imgErr) nextErrors.image = imgErr;

    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.price || nextErrors.image) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    const payload = {
      name: trimmedName,
      price: Number(rawPrice),
      description: description.trim(),
      image: image.trim(),
    };

    if (externalSubmitting === undefined) setInternalSubmitting(true);
    try {
      await Promise.resolve(onSubmit(payload));
    } finally {
      if (externalSubmitting === undefined) setInternalSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
      <div>
        <label htmlFor="product-name" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Product name
        </label>
        <input
          id="product-name"
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            if (errors.name) setErrors((s) => ({ ...s, name: "" }));
          }}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
          placeholder="e.g. Wireless keyboard"
          autoComplete="off"
        />
        {errors.name ? (
          <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors.name}</p>
        ) : null}
      </div>

      <div>
        <label htmlFor="product-price" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Price
        </label>
        <input
          id="product-price"
          type="text"
          inputMode="decimal"
          value={price}
          onChange={(e) => {
            setPrice(e.target.value);
            if (errors.price) setErrors((s) => ({ ...s, price: "" }));
          }}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          placeholder="0.00"
        />
        {errors.price ? (
          <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors.price}</p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor="product-description"
          className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300"
        >
          Description <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <textarea
          id="product-description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={4}
          className="w-full resize-y rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          placeholder="Short summary for buyers…"
        />
      </div>

      <div>
        <label htmlFor="product-image" className="mb-1.5 block text-sm font-medium text-slate-700 dark:text-slate-300">
          Image URL <span className="font-normal text-slate-500">(optional)</span>
        </label>
        <input
          id="product-image"
          type="url"
          value={image}
          onChange={(e) => {
            setImage(e.target.value);
            if (errors.image) setErrors((s) => ({ ...s, image: "" }));
          }}
          className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100"
          placeholder="https://…"
        />
        {errors.image ? (
          <p className="mt-1.5 text-sm text-red-600 dark:text-red-400">{errors.image}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="inline-flex min-w-[7rem] items-center justify-center rounded-xl bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-sky-500 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting ? "Saving…" : submitLabel}
        </button>
      </div>
    </form>
  );
}

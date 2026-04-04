"use client";

import { useRef, useState } from "react";
import toast from "react-hot-toast";

const initialFieldErrors = { name: "", price: "", image: "" };

const MAX_IMAGE_BYTES = 2 * 1024 * 1024;
const ACCEPT_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

function splitInitialImage(initialImage) {
  const s = typeof initialImage === "string" ? initialImage : "";
  if (s.startsWith("data:")) return { url: "", dataUrl: s };
  return { url: s, dataUrl: null };
}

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

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

export function ProductForm({
  initialValues = { name: "", price: "", description: "", image: "" },
  onSubmit,
  submitLabel = "Save",
  isSubmitting: externalSubmitting,
  onCancel,
  cancelLabel = "Cancel",
}) {
  const init = splitInitialImage(initialValues.image ?? "");

  const [name, setName] = useState(initialValues.name ?? "");
  const [price, setPrice] = useState(
    initialValues.price !== undefined && initialValues.price !== ""
      ? String(initialValues.price)
      : ""
  );
  const [description, setDescription] = useState(initialValues.description ?? "");
  const [imageUrl, setImageUrl] = useState(init.url);
  const [imageDataUrl, setImageDataUrl] = useState(init.dataUrl);
  const [errors, setErrors] = useState(initialFieldErrors);
  const [internalSubmitting, setInternalSubmitting] = useState(false);
  const fileInputRef = useRef(null);

  const isSubmitting = externalSubmitting ?? internalSubmitting;

  const previewSrc =
    imageDataUrl ||
    (imageUrl.trim() && !validateImageUrl(imageUrl) ? imageUrl.trim() : null);

  const handleFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!ACCEPT_TYPES.includes(file.type)) {
      toast.error("Use a JPEG, PNG, WebP, or GIF image");
      e.target.value = "";
      return;
    }
    if (file.size > MAX_IMAGE_BYTES) {
      toast.error(`Image must be ${MAX_IMAGE_BYTES / (1024 * 1024)}MB or smaller`);
      e.target.value = "";
      return;
    }

    try {
      const dataUrl = await readFileAsDataUrl(file);
      setImageDataUrl(dataUrl);
      if (errors.image) setErrors((s) => ({ ...s, image: "" }));
      toast.success("Picture added — it will be saved with the product");
    } catch {
      toast.error("Could not load that image");
    }
    e.target.value = "";
  };

  const clearUploadedImage = () => {
    setImageDataUrl(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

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

    const finalImage = (imageDataUrl || imageUrl.trim()).trim();
    if (!imageDataUrl) {
      const imgErr = validateImageUrl(imageUrl);
      if (imgErr) nextErrors.image = imgErr;
    }

    setErrors(nextErrors);
    if (nextErrors.name || nextErrors.price || nextErrors.image) {
      toast.error("Please fix the highlighted fields");
      return;
    }

    const payload = {
      name: trimmedName,
      price: Number(rawPrice),
      description: description.trim(),
      image: finalImage,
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

      <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-600 dark:bg-slate-800/40 ">
        <p className="mb-3 text-sm font-medium text-slate-700 dark:text-slate-300">Product picture (optional)</p>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
          <div className="flex-1 space-y-3">
            <div>
              <label
                htmlFor="product-image-upload"
                className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400"
              >
                Upload from device
              </label>
              <input
                ref={fileInputRef}
                id="product-image-upload"
                type="file"
                accept={ACCEPT_TYPES.join(",")}
                onChange={handleFileChange}
                className="block w-full text-sm text-slate-600 file:me-3 file:rounded-lg file:border-0 file:bg-sky-600 file:px-3 file:py-2 file:text-sm file:font-semibold file:text-white hover:file:bg-sky-500 dark:text-slate-400"
              />
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                JPEG, PNG, WebP, or GIF · max {MAX_IMAGE_BYTES / (1024 * 1024)}MB · stored in your browser
              </p>
            </div>

            <div>
              <label htmlFor="product-image" className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-slate-500 dark:text-slate-400">
                Or image URL
              </label>
              <input
                id="product-image"
                type="url"
                value={imageUrl}
                onChange={(e) => {
                  setImageUrl(e.target.value);
                  if (errors.image) setErrors((s) => ({ ...s, image: "" }));
                }}
                disabled={Boolean(imageDataUrl)}
                className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-slate-900 shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-500/20 disabled:cursor-not-allowed disabled:bg-slate-100 disabled:text-slate-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:disabled:bg-slate-800"
                placeholder="https://…"
              />
              {imageDataUrl ? (
                <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                  URL is ignored while an uploaded picture is used. Remove the upload to use a link instead.
                </p>
              ) : null}
            </div>

            {imageDataUrl ? (
              <button
                type="button"
                onClick={clearUploadedImage}
                className="text-sm font-medium text-red-600 hover:text-red-500 dark:text-red-400 dark:hover:text-red-300"
              >
                Remove uploaded picture
              </button>
            ) : null}
          </div>

          {previewSrc ? (
            <div className="shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white dark:border-slate-600 dark:bg-slate-900">
              {/* eslint-disable-next-line @next/next/no-img-element -- data URLs + arbitrary remote URLs */}
              <img src={previewSrc} alt="" className="h-36 w-full max-w-[200px] object-cover sm:h-40 sm:w-44" />
            </div>
          ) : null}
        </div>

        {errors.image ? (
          <p className="mt-3 text-sm text-red-600 dark:text-red-400">{errors.image}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap gap-3 pt-2">
        {onCancel ? (
          <button
            type="button"
            onClick={onCancel}
            disabled={isSubmitting}
            className="inline-flex min-w-[7rem] items-center justify-center rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {cancelLabel}
          </button>
        ) : null}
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

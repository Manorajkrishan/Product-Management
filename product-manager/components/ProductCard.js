"use client";

import Image from "next/image";
import Link from "next/link";

function formatPrice(n) {
  if (typeof n !== "number" || Number.isNaN(n)) return "—";
  return new Intl.NumberFormat(undefined, { style: "currency", currency: "USD" }).format(n);
}

export function ProductCard({ product, onDelete }) {
  const { id, name, price, description, image } = product;
  const hasImage = typeof image === "string" && image.trim().length > 0;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition hover:border-sky-200 hover:shadow-md dark:border-slate-700 dark:bg-slate-900/50 dark:hover:border-sky-800">
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
        {hasImage ? (
          <Image
            src={image.trim()}
            alt=""
            fill
            className="object-cover transition duration-300 group-hover:scale-[1.03]"
            sizes="(max-width:640px) 100vw, (max-width:1024px) 50vw, 33vw"
            unoptimized
          />
        ) : (
          <div className="flex h-full items-center justify-center text-sm text-slate-400 dark:text-slate-500">
            No image
          </div>
        )}
      </div>
      <div className="flex flex-1 flex-col gap-2 p-4">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <h2 className="text-base font-semibold leading-snug text-slate-900 dark:text-white">{name}</h2>
          <span className="shrink-0 rounded-lg bg-sky-50 px-2 py-0.5 text-sm font-semibold text-sky-800 dark:bg-sky-950/60 dark:text-sky-200">
            {formatPrice(price)}
          </span>
        </div>
        {description ? (
          <p className="line-clamp-3 text-sm text-slate-600 dark:text-slate-400">{description}</p>
        ) : (
          <p className="text-sm italic text-slate-400 dark:text-slate-500">No description</p>
        )}
        <div className="mt-auto flex flex-wrap gap-2 pt-2">
          <Link
            href={`/edit/${id}`}
            className="inline-flex flex-1 items-center justify-center rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-50 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 sm:flex-none"
          >
            Edit
          </Link>
          <button
            type="button"
            onClick={() => onDelete(id)}
            className="inline-flex flex-1 items-center justify-center rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-800 transition hover:bg-red-100 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-200 dark:hover:bg-red-950/60 sm:flex-none"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  );
}

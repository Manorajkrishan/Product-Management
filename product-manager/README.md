# Product Hub — Product Management (Assessment)

A small **product management** UI built with **Next.js (App Router)** and **Tailwind CSS**. Users can **add**, **view**, **edit**, and **delete** products. All data is stored in the browser with **`localStorage`** (no backend).

## Tech stack

- [Next.js 16](https://nextjs.org/) — App Router (`app/`)
- [React 19](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [react-hot-toast](https://react-hot-toast.com/) — success / error toasts
- [next-themes](https://github.com/pacocoursey/next-themes) — light / dark mode toggle (respects system by default)

## Features

- **CRUD**: create, list, update, delete products
- **Fields**: name, price, description (optional), image URL (optional)
- **Search**: filter by name or description on the home page
- **Validation**: required name & price; price must be a non‑negative number; optional image must be `http`/`https`
- **Toasts** on add, update, delete
- **Dark mode** toggle in the header
- **Responsive** card grid and layout

## Getting started

### Prerequisites

- Node.js 18.18+ (20+ recommended)

### Install & run

```bash
cd product-manager
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Production build

```bash
npm run build
npm start
```

## Project structure (high level)

- `app/page.js` — product list + search
- `app/add/page.js` — add product form
- `app/edit/[id]/page.js` — edit product form
- `components/` — `Header`, `ProductCard`, `ProductForm`, `Providers`, `ThemeToggle`
- `utils/localStorage.js` — read/write products in `localStorage`

## Assumptions & possible improvements

- **Images**: Implemented as **URLs only** (no file upload). `next/image` is used with `unoptimized` for arbitrary hosts; `remotePatterns` in `next.config.mjs` allows common remote URLs during optimization if you turn `unoptimized` off later.
- **Persistence**: Data is **per browser / per device**. Clearing site data removes products.
- **IDs**: `crypto.randomUUID()` when available, with a time-based fallback.
- **Future ideas**: CSV export, categories, drag-and-drop image upload to a third-party host, or a real API + database when a backend is required.

## Submission

Push this folder to a GitHub repository and share the link. Include this README for setup and evaluation.

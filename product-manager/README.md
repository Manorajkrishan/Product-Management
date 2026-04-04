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
- **Dashboard UI**: card grid with hover polish; **edit** opens in a **modal** ( `/edit/[id]` still works and redirects to open the same editor )
- **Fields**: name, price, description (optional), product picture via **file upload** or **image URL** (optional)
- **Search** + **sort** (name A–Z / Z–A, price low–high / high–low, or order added)
- **Validation** + **toasts** for feedback; **delete** uses a browser confirm
- **Empty state** when there are no products
- **Dark mode** toggle in the header
- **Responsive** `grid-cols-1 md:grid-cols-2 lg:grid-cols-3` layout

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

- **Images**: **Upload** stores a base64 data URL in `localStorage` (2MB max per file); **URL** still works. Large catalogs can hit browser storage limits — use smaller images or URLs for many products. `next/image` uses `unoptimized` for data URLs and remote hosts.
- **Persistence**: Data is **per browser / per device**. Clearing site data removes products.
- **IDs**: `crypto.randomUUID()` when available, with a time-based fallback.
- **Future ideas**: CSV export, categories, drag-and-drop image upload to a third-party host, or a real API + database when a backend is required.

## Submission

Push this folder to a GitHub repository and share the link. Include this README for setup and evaluation.

"use client";

import { useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";

export default function EditProductRedirectPage() {
  const params = useParams();
  const router = useRouter();
  const rawId = params?.id;
  const id = Array.isArray(rawId) ? rawId[0] : rawId;

  useEffect(() => {
    if (id && typeof id === "string") {
      router.replace(`/?edit=${encodeURIComponent(id)}`, { scroll: false });
    } else {
      router.replace("/");
    }
  }, [id, router]);

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-4 bg-slate-50 px-4 dark:bg-slate-950">
      <p className="text-sm text-slate-600 dark:text-slate-400">Opening editor…</p>
      <Link href="/" className="text-sm font-medium text-sky-600 hover:underline dark:text-sky-400">
        Back to dashboard
      </Link>
    </div>
  );
}

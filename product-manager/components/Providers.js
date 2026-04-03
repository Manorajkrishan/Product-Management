"use client";

import { ThemeProvider } from "next-themes";
import { Toaster } from "react-hot-toast";

export function Providers({ children }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      {children}
      <Toaster
        position="bottom-right"
        toastOptions={{
          className: "dark:bg-slate-800 dark:text-slate-100",
          duration: 3200,
        }}
      />
    </ThemeProvider>
  );
}

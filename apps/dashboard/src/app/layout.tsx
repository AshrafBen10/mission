import type {Metadata} from "next";
import type {ReactNode} from "react";

import {StoreProvider} from "@/lib/store";

import "./global.css";

export const metadata: Metadata = {
  description: "A self-contained frontend-only data dashboard demo built with HeroUI v3.",
  title: "Data Dashboard – HeroUI Demo",
};

export default function RootLayout({children}: {children: ReactNode}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans text-foreground antialiased">
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}

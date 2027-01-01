import "./globals.css";
import type { ReactNode } from "react";
import type { Metadata, Viewport } from "next";

export const metadata: Metadata = {
  title: "CV Builder by DevDian",
  description: "Buat dan simpan CV dengan template pilihanmu.",
};
export const viewport: Viewport = { themeColor: "#111d43" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="id"><body>{children}</body></html>;
}

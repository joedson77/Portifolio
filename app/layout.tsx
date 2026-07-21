import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joedson — Digital experiences with edge",
  description: "Joedson Barbosa — Front-end Web Developer specializing in Shopify customization.",
  icons: { icon: "/favicon.ico" }
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR"><body>{children}</body></html>;
}

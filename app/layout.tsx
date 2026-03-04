import "./globals.css";
import { ReactNode } from "react";

export const metadata = {
  title: "Whop Checkout",
  description: "Shopify-like checkout with Whop adapter"
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

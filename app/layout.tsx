import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import TopNav from "@/components/TopNav";
import BottomNav from "@/components/BottomNav";
import { CartProvider } from "@/context/CartContext";
import CartBar from "@/components/CartBar";

export const metadata: Metadata = {
  title: "Blinkit Clone",
  description: "Grocery delivery app",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased text-gray-900 bg-gray-50">
        <CartProvider>
          <TopNav />
          <main className="pt-20 pb-32 min-h-screen">
            {/* Added extra padding-bottom (pb-32) to prevent content being hidden behind fixed bottom panel */}
            {children}
          </main>
          <BottomNav />
          <CartBar />
        </CartProvider>
      </body>
    </html>
  );
}

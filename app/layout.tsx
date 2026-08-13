import type { Metadata, Viewport } from "next";
import { Cinzel, Merriweather } from "next/font/google";
import "./globals.css";
import { CartProvider } from "@/lib/cart-context";
import Navbar from "@/components/navbar/Navbar";
import CartDrawer from "@/components/cart/CartDrawer";
import Footer from "@/components/footer/Footer";
import { restaurantConfig } from "@/config/restaurant";

const cinzel = Cinzel({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cinzel",
  display: "swap",
});

const merriweather = Merriweather({
  subsets: ["latin"],
  weight: ["300", "400", "700"],
  variable: "--font-merriweather",
  display: "swap",
});

export const metadata: Metadata = {
  title: `${restaurantConfig.name} — Cocina campestre Imbabureña`,
  description:
    "Restaurante campestre en Imantag, Ecuador. Cocina tradicional Imbabureña, cuy, trucha, tilapia y parrilladas. Pide en línea y recibe por WhatsApp.",
};

export const viewport: Viewport = {
  themeColor: "#EFE6D8",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="es">
      <body className={`${cinzel.variable} ${merriweather.variable} font-body antialiased`}>
        <CartProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
          <CartDrawer />
        </CartProvider>
      </body>
    </html>
  );
}

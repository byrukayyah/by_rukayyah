import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import ByRukayyahChatbot from "@/components/ByRukayyahChatbot";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "by_rukayyah — Bespoke Fashion & Tailoring | Kano State, Nigeria",
    template: "%s | by_rukayyah",
  },
  description:
    "Refined bespoke modest fashion and custom tailoring in Kano State, Nigeria. Discover hand-beaded T-Bubu gowns, silk Abayas, tailored Atamfa, cord lace, veils, turbans, embellished mules, and kids couture.",
  keywords: [
    "by_rukayyah",
    "Kano bespoke tailor",
    "Nigerian modest fashion",
    "beaded T-Bubu gown",
    "Kano abaya designer",
    "Atamfa tailoring",
    "bespoke Nigerian lace",
    "luxury turbans and veils",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col bg-ivory text-charcoal font-sans antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <ByRukayyahChatbot />
        <FloatingWhatsApp />
      </body>
    </html>
  );
}

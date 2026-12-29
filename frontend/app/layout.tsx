import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Anton, Barlow_Condensed, Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import Preloader from "@/components/Preloader";
import SmoothScroll from "@/components/SmoothScroll";

// Playfair Display is loaded upright only (600/700); the site uses no italics.
const serif = Playfair_Display({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const anton = Anton({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-anton",
  display: "swap",
});

const condensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-condensed",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Studio Size — Independent Creative Design Studio",
  description:
    "Design studio for timeless strategy, motion, branding, packaging and naming. Back to the simple, intuitive, and inspiring.",
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className={`${serif.variable} ${anton.variable} ${condensed.variable} ${inter.variable}`}>
      <body className="bg-black font-sans text-white antialiased">
        <SmoothScroll />
        <Preloader />
        {children}
      </body>
    </html>
  );
}

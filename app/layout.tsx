import { Suspense } from "react";
import type { Metadata } from "next";
import { Inter, Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

const inter = Inter({ subsets: ["latin"], variable: "--font-body" });
const spaceGrotesk = Space_Grotesk({ subsets: ["latin"], weight: ["600"], variable: "--font-heading" });
const ibmPlexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400"], variable: "--font-mono" });

export const metadata: Metadata = {
  metadataBase: new URL('https://jeemenergy.com'),
  title: "Jeem Energy | Solar Panel Manufacturer, India",
  description:
    "Jeem Energy manufactures high-efficiency solar modules in India, delivering renewable energy solutions for residential, commercial, and utility-scale projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preload" href="/hero-bg.png" as="image" />
      </head>
      <body className={`${inter.variable} ${spaceGrotesk.variable} ${ibmPlexMono.variable} font-body flex min-h-screen flex-col antialiased`}>
        <Suspense fallback={null}>
                      <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <ScrollToTop />
                  </Suspense>
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Metal_Mania, Inter } from "next/font/google";
import "./globals.css";

const metalMania = Metal_Mania({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-metal",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "The Walking Red",
  description: "A survival guide for us.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${metalMania.variable} ${inter.variable} antialiased bg-twd-black text-white min-h-screen relative`}
      >
        <div className="fixed inset-0 twd-texture z-50 pointer-events-none opacity-40 mix-blend-overlay" />
        {children}
      </body>
    </html>
  );
}

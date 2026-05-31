import type { Metadata } from "next";
import { Manrope, Syne } from "next/font/google";
import { LenisProvider } from "@/components/animations/lenis-provider";
import { AnimatedCursor } from "@/components/ui/animated-cursor";
import { Navbar } from "@/components/layout/navbar";
import "./globals.css";

const satoshi = Manrope({
  variable: "--font-satoshi",
  subsets: ["latin"],
});

const clashDisplay = Syne({
  variable: "--font-clash",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "NOCTRA Atelier",
  description: "Cinematic editorial fashion archive experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${satoshi.variable} ${clashDisplay.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#0b0b0d] text-zinc-50">
        <LenisProvider>
          <Navbar />
          <AnimatedCursor />
          {children}
        </LenisProvider>
      </body>
    </html>
  );
}


import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hiral Thummar | MERN Stack & Backend Engineer",
  description:
    "Portfolio of Hiral Thummar — MERN Stack Developer specializing in Node.js, NestJS, scalable REST APIs, and modern web applications.",
  icons: {
    icon: "/images/logo/ht.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased scroll-smooth`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-white text-[#1f1610] selection:bg-[#7c4d31]/15 selection:text-[#2d1d14]">
        {children}
      </body>
    </html>
  );
}

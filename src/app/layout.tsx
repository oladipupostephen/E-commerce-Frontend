import type { Metadata } from "next";
import { Geist, Geist_Mono, Unbounded, Merienda } from "next/font/google";
import "./globals.css";
import Navbar from "./Components/Navbar/Navbar";

const merinda = Merienda({
  variable: "--font-merienda",
  subsets: ["latin"],
  display: "swap",
});

const unbounded = Unbounded({
  variable: "--font-unbounded",
  subsets: ["latin"],
  display: "swap",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Gadget hub",
  description: "Gadget store gadget store",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${unbounded.variable} ${merinda.variable} `}>
        <Navbar />
        {children}
      </body>
    </html>
  );
}

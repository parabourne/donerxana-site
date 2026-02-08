import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "DönərXana",
    template: "%s | DönərXana",
  },
  description:
    "Dönər, pizza, burger və fast-food menyusu. Sürətli servis və çatdırılma.",
  keywords: ["dönər", "pizza", "burger", "fast food", "restaurant"],
  metadataBase: new URL("https://example.com"),
  openGraph: {
    title: "DönərXana",
    description: "Təzə dönər və fast food menyusu",
    type: "website",
    locale: "az_AZ",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="az">
      <body
        className={`${geistSans.variable} ${geistMono.variable} bg-white text-gray-900 antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

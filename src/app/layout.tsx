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
  title: "Netflix Clone - Stream Movies & TV Shows",
  description: "Watch unlimited movies and TV shows on your favorite devices. Built with Next.js 14, TypeScript, and TMDB API.",
  keywords: ["netflix", "movies", "tv shows", "streaming", "entertainment"],
  authors: [{ name: "Netflix Clone" }],
  openGraph: {
    title: "Netflix Clone - Stream Movies & TV Shows",
    description: "Watch unlimited movies and TV shows on your favorite devices.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Netflix Clone - Stream Movies & TV Shows",
    description: "Watch unlimited movies and TV shows on your favorite devices.",
  },
  robots: "index, follow",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta name="theme-color" content="#000000" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="black-translucent" />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}

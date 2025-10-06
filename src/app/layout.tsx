import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import PWARegistrar from "@/components/PWARegistrar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Deutsch Lernen - Platform Latihan Bahasa Jerman",
  description: "Platform gratis untuk latihan percakapan bahasa Jerman dengan AI. Chatbot dan voice bot untuk persiapan tinggal di Jerman.",
  keywords: ["Deutsch Lernen", "Bahasa Jerman", "Latihan Bahasa", "Chatbot", "Voice Bot", "Speech Recognition", "AI", "PWA"],
  authors: [{ name: "Deutsch Lernen Team" }],
  openGraph: {
    title: "Deutsch Lernen - Platform Latihan Bahasa Jerman",
    description: "Platform gratis untuk latihan percakapan bahasa Jerman dengan AI",
    url: "https://deutsch-lernen.app",
    siteName: "Deutsch Lernen",
    type: "website",
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deutsch Lernen - Platform Latihan Bahasa Jerman",
    description: "Platform gratis untuk latihan percakapan bahasa Jerman dengan AI",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    shortcut: "/favicon.ico",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "default",
    title: "Deutsch Lernen",
  },
  formatDetection: {
    telephone: false,
  },
  other: {
    "msapplication-TileColor": "#000000",
    "msapplication-config": "/browserconfig.xml",
    "theme-color": "#000000"
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="de" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <PWARegistrar />
        <Toaster />
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "ADRACA - AI-Powered Industrial Automation Platform",
    template: "%s | ADRACA",
  },
  description: "Transform your enterprise with ADRACA's AI-powered automation platform. Seamlessly integrate with SAP, Salesforce, Oracle, and AWS. Boost productivity, reduce costs, and unlock intelligent insights across your organization.",
  keywords: [
    "AI automation",
    "enterprise automation",
    "industrial AI",
    "business intelligence",
    "SAP integration",
    "Salesforce automation",
    "Oracle integration",
    "AWS cloud",
    "data analytics",
    "machine learning",
    "process automation",
    "digital transformation",
  ],
  authors: [{ name: "ADRACA" }],
  creator: "ADRACA",
  publisher: "ADRACA",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL("https://adraca.ai"),
  openGraph: {
    title: "ADRACA - AI-Powered Industrial Automation",
    description: "Enterprise-grade AI automation platform integrating seamlessly with your tech stack. Real-time analytics, intelligent insights, 99.99% uptime.",
    url: "https://adraca.ai",
    siteName: "ADRACA",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "ADRACA AI Platform",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "ADRACA - AI-Powered Industrial Automation",
    description: "Transform your enterprise with intelligent automation. Seamless integrations, real-time insights, global reach.",
    images: ["/og-image.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${inter.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}

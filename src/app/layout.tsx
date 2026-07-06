import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://ianodundo.com";
const description =
  "Ian Frank Odundo — Digital Marketing Manager, Full-Stack Developer, and Product Designer building AI-powered growth systems. Founder of WinWil, building Sauti.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Ian Frank Odundo — Marketing, Code & AI",
    template: "%s · Ian Frank Odundo",
  },
  description,
  keywords: [
    "Ian Frank Odundo",
    "Digital Marketing Manager",
    "Full-Stack Developer",
    "Product Designer",
    "AI Product",
    "Next.js",
    "FastAPI",
    "Nairobi",
    "WinWil",
    "Sauti",
  ],
  authors: [{ name: "Ian Frank Odundo" }],
  creator: "Ian Frank Odundo",
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "Ian Frank Odundo — Marketing, Code & AI",
    description,
    siteName: "Ian Frank Odundo",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ian Frank Odundo — Marketing, Code & AI",
    description,
    creator: "@ianodundo",
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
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
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}

import "./globals.css";

import { Providers } from "@/components/layout/Providers";
import { constructMetadata, siteConfig } from "@/lib/site-config";
import { GeistMono } from "geist/font/mono";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next"

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
    { media: "(prefers-color-scheme: dark)", color: "#020617" },
  ],
};

const rootMetadata = constructMetadata({
  title: "Sandesh Dawkhar - Full-Stack & AI Engineer",
  description:
    "Portfolio of Sandesh Dawkhar, a full-stack and AI engineer building developer tools, web platforms, and document-intelligence systems.",
  pathname: "/",
  icons: "/favicon.ico",
});

export const metadata: Metadata = {
  ...rootMetadata,
  metadataBase: new URL(siteConfig.url),
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        suppressHydrationWarning
        className={`${GeistMono.className} bg-background text-foreground antialiased selection:bg-primary/20`}
      >
        <Providers>
          {children}
        </Providers>
        <Analytics />
      </body>
    </html>
  );
}

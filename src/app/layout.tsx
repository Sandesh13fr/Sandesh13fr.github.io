import "./globals.css";

import { Providers } from "@/components/layout/Providers";
import { constructMetadata, siteConfig } from "@/lib/site-config";
import { GeistMono } from "geist/font/mono";
import { GeistSans } from "geist/font/sans";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";

export const viewport: Viewport = {
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f7fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0e1f" },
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
    <html
      lang="en"
      dir="ltr"
      suppressHydrationWarning
      className={`${GeistSans.variable} ${GeistMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="font-sans bg-background text-foreground antialiased selection:bg-primary/20 selection:text-foreground"
      >
        <Providers>{children}</Providers>
        <Analytics />
      </body>
    </html>
  );
}

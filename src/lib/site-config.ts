import { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_URL || "https://www.sandesh13fr.me";

export const siteConfig = {
  name: "Sandesh Dawkhar",
  username: "Sandesh13fr",
  description:
    "Full-stack and AI engineer working across animal welfare, safety, responsible AI, Web3, and research with TypeScript, Next.js, Python, FastAPI, PostgreSQL, and LLM integrations.",
  url: BASE_URL,
  ogImage: "/images/thumbnail2.png",
  links: {
    linkedin: "https://linkedin.com/in/Sandesh13fr",
    github: "https://github.com/Sandesh13fr",
  },
};

interface MetadataProps {
  title?: string;
  description?: string;
  image?: string;
  pathname?: string;
  icons?: Metadata["icons"];
  noIndex?: boolean;
  type?: "website" | "article";
}

export function constructMetadata({
  title = "Sandesh Dawkhar - Full-Stack & AI Engineer",
  description = siteConfig.description,
  image = siteConfig.ogImage,
  pathname = "/",
  icons,
  noIndex = false,
  type = "website",
}: MetadataProps = {}): Metadata {
  const metadataBase = new URL(siteConfig.url);
  const imageUrl = image.startsWith("http") ? image : new URL(image, metadataBase).toString();
  const metadataIcons = icons ?? {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  };

  return {
    metadataBase,
    title,
    description,
    alternates: {
      canonical: pathname,
    },
    openGraph: {
      title,
      description,
      url: pathname,
      siteName: "Sandesh Dawkhar Portfolio",
      locale: "en_US",
      type,
      images: [
        {
          url: imageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [imageUrl],
      creator: "@Sandesh13fr",
    },
    icons: metadataIcons,
    robots: {
      index: !noIndex,
      follow: !noIndex,
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}


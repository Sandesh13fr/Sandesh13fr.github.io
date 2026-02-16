import { Metadata } from "next";

const BASE_URL = process.env.NEXT_PUBLIC_URL || "https://sandesh13fr.me";

export const siteConfig = {
  name: "Sandesh P. Dawkhar",
  username: "Sandesh13fr",
  description:
    "Full-stack engineer with experience building end-to-end products using MERN and FARM stacks.",
  url: BASE_URL,
  ogImage: "/og-image.png?v1",
  links: {
    linkedin: "https://linkedin.com/in/Sandesh13fr",
    github: "https://github.com/Sandesh13fr",
  },
};

interface MetadataProps {
  title?: string;
  description?: string;
  image?: string;
  icons?: string | Array<any>;
  noIndex?: boolean;
}

export function constructMetadata({
  title = "Sandesh P. Dawkhar - Full-Stack Engineer",
  description = siteConfig.description,
  image = siteConfig.ogImage,
  icons = "/favicon.ico",
  noIndex = false,
}: MetadataProps = {}): Metadata {
  return {
    title: {
      default: title,
      template: "%s",
    },
    description,
    openGraph: {
      title,
      description,
      url: siteConfig.url,
      siteName: "Sandesh Portfolio",
      locale: "en_US",
      type: "website",
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: description,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
      creator: "@Sandesh13fr",
    },
    icons: {
      icon: icons,
      shortcut: icons,
      apple: icons,
    },
    metadataBase: new URL(siteConfig.url),
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}

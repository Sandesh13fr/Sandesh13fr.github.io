import "./globals.css";

export const metadata = {
  title: "Sandesh P. Dawkhar — Full-Stack Engineer",
  description: "Full-stack engineer building end-to-end web applications with MERN & FARM stacks. Experience in scalable backends, modern frontends, AI-enabled features, and automation workflows.",
  keywords: ["Sandesh Dawkhar", "Full-Stack Engineer", "React", "Node.js", "Portfolio", "Web Developer", "Mumbai"],
  authors: [{ name: "Sandesh P. Dawkhar" }],
  openGraph: {
    title: "Sandesh P. Dawkhar — Full-Stack Engineer",
    description: "Crafting digital products at the intersection of design & code",
    url: "https://sandesh13fr.me",
    siteName: "Sandesh Dawkhar Portfolio",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sandesh P. Dawkhar — Full-Stack Engineer",
    description: "Crafting digital products at the intersection of design & code",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Sandesh P. Dawkhar",
              url: "https://sandesh13fr.me",
              jobTitle: "Full-Stack Engineer",
              email: "sandeshdawkhar13@gmail.com",
              address: {
                "@type": "PostalAddress",
                addressLocality: "Mumbai",
                addressCountry: "India",
              },
              sameAs: [
                "https://github.com/Sandesh13fr",
                "https://linkedin.com/in/Sandesh13fr",
              ],
            }),
          }}
        />
      </head>
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}

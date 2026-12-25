import "./globals.css";
import { siteUrl, title, description } from "./site";

const image = {
  url: "/assets/relief-satin.webp",
  width: 1672,
  height: 941,
  alt: "Coirfirm sculpted coir fibre panels in a sunlit living room",
};
export const metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: {
    canonical: "/",
    types: { "application/ld+json": "/catalog.json" },
  },
  openGraph: {
    type: "website",
    siteName: "Coirfirm",
    locale: "en_IN",
    url: "/",
    title,
    description,
    images: [image],
  },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

import "./globals.css";

export const metadata = {
  title: "Coirfirm — Natural Coir Fibre Wall Panels",
  description:
    "Discover Coirfirm sculptural 3D wall panels made from coir fibre. Explore eight profiles, compare finishes and estimate your wall.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}

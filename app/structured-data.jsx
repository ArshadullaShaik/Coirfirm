import { siteUrl, title, description } from "./site";
import { catalog, organization } from "./catalog";

export default function StructuredData({ product }) {
  const data = product || {
    "@type": "CollectionPage",
    url: siteUrl + "/",
    name: title,
    description,
    publisher: organization,
    mainEntity: {
      "@type": "ItemList",
      name: "Coir fibre wall panel collection",
      numberOfItems: catalog.length,
      itemListElement: catalog.map(({ name, url }, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name,
        url,
      })),
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          ...data,
        }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

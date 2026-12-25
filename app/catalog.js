import { siteUrl } from "./site";
import { panels, rate, sizes, finishes, exclusions } from "./products";

export const organization = {
  "@type": "Organization",
  "@id": siteUrl + "/#organization",
  name: "CoirFirm",
  url: siteUrl + "/",
  email: "sales@coirfirm.com",
  telephone: ["+917989053744", "+919390662902"],
};

export const catalog = panels.map((panel) => ({
  "@type": "Product",
  "@id": siteUrl + panel.path + "#product",
  url: siteUrl + panel.path,
  name: panel.name + " coir fibre wall panel",
  description: panel.description,
  material: "Coir fibre",
  brand: { "@type": "Brand", name: organization.name },
  category: panel.categories,
  image: [siteUrl + panel.texture, siteUrl + panel.room],
  size: sizes,
  additionalProperty: {
    "@type": "PropertyValue",
    name: "Finish options",
    value: finishes.join(", "),
  },
  offers: {
    "@type": "Offer",
    url: siteUrl + panel.path,
    price: rate,
    priceCurrency: "INR",
    description: "Material price per square foot. " + exclusions,
    priceSpecification: {
      "@type": "UnitPriceSpecification",
      price: rate,
      priceCurrency: "INR",
      referenceQuantity: {
        "@type": "QuantitativeValue",
        value: 1,
        unitCode: "FTK",
        unitText: "square foot",
      },
    },
  },
}));

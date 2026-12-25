import { siteUrl } from "./site";
import { catalog } from "./catalog";
export default function sitemap() {
  return [
    {
      url: siteUrl + "/",
      images: [
        "relief-satin",
        "hero0",
        "bedroom-satin",

        "interior0",
        "interior1",
        "interior2",
        "interior3",
      ].map((name) => siteUrl + "/assets/" + name + ".webp"),
    },
    ...catalog.map(({ url, image }) => ({ url, images: image })),
  ];
}

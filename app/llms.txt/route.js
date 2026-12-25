import { siteUrl } from "../site";
import { catalog, organization } from "../catalog";
import { sizes, finishes, rate, exclusions } from "../products";
export const dynamic = "force-static";
export function GET() {
  const text = `# CoirFirm

> Natural coir fibre wall panels for interiors. Base material price is INR ${rate} per square foot. ${exclusions}

Standard sizes are ${sizes.join(
    " and "
  )}. Contact the studio for custom dimensions. Finish options include ${finishes.join(
    ", "
  )}. Contact ${organization.email} for samples and project quotes.

## Panel designs

${catalog
  .map((item) => "- [" + item.name + "](" + item.url + "): " + item.description)
  .join("\n")}

## Resources

- [Full catalogue in JSON-LD](${siteUrl}/catalog.json)
- [Finish previews](${siteUrl}/#finishes)
- [Wall cost calculator](${siteUrl}/#trade)
- [Studio contact details](${siteUrl}/#contact)
`;
  return new Response(text, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}

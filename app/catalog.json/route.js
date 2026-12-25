import { catalog, organization } from "../catalog";
export const dynamic = "force-static";
export function GET() {
  return Response.json(
    { "@context": "https://schema.org", "@graph": [organization, ...catalog] },
    { headers: { "Content-Type": "application/ld+json; charset=utf-8" } }
  );
}

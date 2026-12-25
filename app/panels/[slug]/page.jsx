import { notFound } from "next/navigation";
import { panels, rate, sizes, finishes, exclusions } from "../../products";
import { catalog, organization } from "../../catalog";
import StructuredData from "../../structured-data";

export const dynamicParams = false;
export function generateStaticParams() {
  return panels.map(({ slug }) => ({ slug }));
}
async function findPanel(params) {
  const { slug } = await params;
  const panel = panels.find((p) => p.slug === slug);
  if (!panel) notFound();
  return panel;
}
export async function generateMetadata({ params }) {
  const { name, path, description, room } = await findPanel(params);
  const title = name + " Coir Fibre Wall Panel | CoirFirm";
  const images = [{ url: room, alt: name + " wall panel in a room" }];
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: "CoirFirm",
      title,
      description,
      url: path,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
export default async function PanelPage({ params }) {
  const panel = await findPanel(params);
  const { name, description, texture, room } = panel;
  const index = panels.indexOf(panel);
  const next = panels[(index + 1) % panels.length];
  return (
    <main className="spec">
      <StructuredData product={catalog[index]} />
      <div className="spec-bar">
        <a className="logo" href="/">
          CoirFirm
        </a>
        <a href="/#collection">← All wall panels</a>
      </div>
      <article>
        <div className="spec-images">
          <img
            fetchPriority="high"
            src={room}
            alt={name + " coir wall panels in a living space"}
          />
          <img src={texture} alt={name + " panel texture close-up"} />
        </div>
        <div>
          <div className="label">Coir fibre wall panels</div>
          <h1>{name}</h1>
          <p>{description}</p>
          <dl>
            <div>
              <dt>Material</dt>
              <dd>Natural coir fibre</dd>
            </div>
            <div>
              <dt>Standard sizes</dt>
              <dd>{sizes.join(" and ")}</dd>
            </div>
            <div>
              <dt>Finishes</dt>
              <dd>{finishes.join(", ")}</dd>
            </div>
            <div>
              <dt>Material price</dt>
              <dd>₹{rate} per square foot</dd>
            </div>
          </dl>
          <p>
            {exclusions} For custom sizes, send your wall dimensions to{" "}
            <a href={"mailto:" + organization.email}>{organization.email}</a>.
          </p>
          <div className="actions">
            <a
              className="pill dark"
              href={
                "mailto:" +
                organization.email +
                "?subject=" +
                encodeURIComponent("Sample request for " + name)
              }
            >
              Request a sample ↗
            </a>
            <a className="download" href="/#trade">
              Estimate your wall →
            </a>
          </div>
        </div>
      </article>
      <div className="spec-bar">
        <a href="/#finishes">Compare finishes</a>
        <a href={next.path}>{next.name} →</a>
      </div>
    </main>
  );
}

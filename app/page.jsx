import {
  Header,
  Hero,
  Collection,
  Finishes,
  Interiors,
  Trade,
  Contact,
  Enquiries,
  LitScene,
} from "./components";

export default function Page() {
  return (
    <Enquiries>
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <defs>
          <symbol id="mark" viewBox="0 0 44 44">
            <g fill="none" stroke="currentColor" strokeWidth="1.7">
              <path d="M22 41C8 39 2 30 2 16c14 2 20 11 20 25Zm0 0c14-2 20-11 20-25-14 2-20 11-20 25Z" />
              <path d="M8 17V8q11 4 14 18Q25 12 36 8v9M15 12q2-6 7-10 5 4 7 10M22 26V3M2 16l20 25 20-25" />
            </g>
          </symbol>
          <symbol id="arrow" viewBox="0 0 24 24">
            <path
              d="M2 12h19m-8-8 8 8-8 8"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            />
          </symbol>
          <symbol id="download" viewBox="0 0 24 24">
            <path
              d="M12 2v14m-6-6 6 6 6-6M3 16v5h18v-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            />
          </symbol>
        </defs>
      </svg>
      <Header />
      <main>
        <Hero />
        <Collection />
        <section className="split" id="material">
          <LitScene
            className="material-photo"
            scene="panel6"
            toggleLabel="Coir fibre surface"
          >
            <img
              src="/assets/panel6.webp"
              loading="lazy"
              alt="Natural fibres within a grooved coir panel"
            />
          </LitScene>
          <div>
            <div className="label">Our material</div>
            <h2>
              From coir fibre
              <br />
              to <i>surface.</i>
            </h2>
            <p>
              Look closely and you can still see the strands of coir fibre.
              Compressed into architectural panels, they give each surface its
              grain. Raised forms and recessed lines catch the changing light
              throughout the day.
            </p>
            <details open>
              <summary>Where to use coir</summary>
              <p>
                Frame a single panel as artwork, wrap a reception wall in a
                repeating pattern or run vertical ribs behind a headboard.
              </p>
            </details>
            <details>
              <summary>Working with the panels</summary>
              <p>
                The panels accept screws and nails. Share your wall measurements
                and substrate with the studio for fixing advice and custom
                sizing.
              </p>
            </details>
          </div>
        </section>
        <Finishes />
        <Interiors />
        <Trade />
      </main>
      <Contact />
    </Enquiries>
  );
}

import StructuredData from "./structured-data";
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
      <StructuredData />
      <svg
        width="0"
        height="0"
        style={{ position: "absolute" }}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="cg-green" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#1e4923" />
            <stop offset="55%" stopColor="#336c2d" />
            <stop offset="100%" stopColor="#4e8932" />
          </linearGradient>
          <linearGradient id="cg-leaf" x1="0" y1="1" x2="1" y2="0">
            <stop offset="0%" stopColor="#4d8229" />
            <stop offset="100%" stopColor="#8bb536" />
          </linearGradient>
          <linearGradient id="cg-coir" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#cc8a36" />
            <stop offset="55%" stopColor="#a66821" />
            <stop offset="100%" stopColor="#7c4814" />
          </linearGradient>
          <symbol id="mark" viewBox="0 0 64 64">
            <path
              d="M15.2 28.6C10.2 24.8 9 19.6 10.6 15.2C15.4 17.6 17.6 22.8 15.2 28.6Z"
              fill="url(#cg-leaf)"
              stroke="#1b3a1d"
              strokeWidth="0.7"
            />
            <path
              d="M14.8 27.3Q12.4 22 11 16.5"
              fill="none"
              stroke="#224521"
              strokeWidth="0.65"
              strokeLinecap="round"
            />
            <path
              d="M23.5 16.6C19.2 12.6 19 7.8 20.6 3.8C25.2 6.8 26.8 11.6 23.5 16.6Z"
              fill="url(#cg-leaf)"
              stroke="#1b3a1d"
              strokeWidth="0.7"
            />
            <path
              d="M23.2 15.4Q21.6 10.4 20.8 5"
              fill="none"
              stroke="#224521"
              strokeWidth="0.65"
              strokeLinecap="round"
            />
            <path
              d="M26.8 18.6C29.4 9 35.8 4.2 44.2 2.2C42.6 10.8 37.6 16.4 29.2 18.8Z"
              fill="url(#cg-leaf)"
              stroke="#1b3a1d"
              strokeWidth="0.75"
            />
            <path
              d="M27.8 18.1Q35.2 10.2 42.8 3.4"
              fill="none"
              stroke="#224521"
              strokeWidth="0.75"
              strokeLinecap="round"
            />
            <path
              d="M53.8 20.2C48.4 13.8 39.4 11.6 31.2 14.8C19.8 19.2 13.8 31.4 17.2 43.2C20.6 54.8 33 61.2 45 57.6C49.4 56.3 53 53.5 55.6 49.8C50.4 53.4 43.8 54.8 37.8 53.3C27.8 50.8 21.4 41.8 22.4 31.8C23.3 22.8 30.6 16.2 39.6 16C45 15.9 50 17.6 53.8 20.2Z"
              fill="url(#cg-green)"
              stroke="#18361b"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />
            <path
              d="M27 50.2C23 42.8 23.2 33.4 28.4 26.2C30.8 23 33.4 21 36.2 19.8C32.4 23.4 29.6 27.2 28.2 31.6C31.2 28.6 35.8 28.2 40.4 30.2C36 32.8 31.8 33.2 28.2 34.4C26.4 39.6 26.4 45 27 50.2Z"
              fill="url(#cg-leaf)"
              stroke="#1b3a1d"
              strokeWidth="0.7"
              strokeLinejoin="round"
            />
            <path
              d="M28 33.2Q33.5 30.4 38.8 30.2"
              fill="none"
              stroke="#224521"
              strokeWidth="0.65"
              strokeLinecap="round"
            />
            <path
              d="M31.6 22.6C37.6 18.2 46.2 19.2 51.4 25L45.8 29.2C42.2 25 37 23.4 31.6 22.6Z"
              fill="url(#cg-coir)"
              stroke="#4c2c0d"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />
            <path
              d="M31.2 47.4C37 47.6 42.4 46 45.8 42.2L51.2 46.6C45.6 52.4 36.8 52.8 31.2 47.4Z"
              fill="url(#cg-coir)"
              stroke="#4c2c0d"
              strokeWidth="0.75"
              strokeLinejoin="round"
            />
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

"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

const Enquiry = createContext(null);

export function Enquiries({ children }) {
  const [request, setRequest] = useState(null);
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const observer = new IntersectionObserver((entries) =>
      entries.forEach(({ target, isIntersecting }) => {
        if (!isIntersecting) return;
        if (!motion.matches)
          target.animate(
            [
              { opacity: 0, transform: "translateY(28px)" },
              { opacity: 1, transform: "none" },
            ],
            { duration: 750, easing: "cubic-bezier(.18,.72,.25,1)" }
          );
        observer.unobserve(target);
      })
    );
    document
      .querySelectorAll("h2,.calc,.intro")
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
  return (
    <Enquiry.Provider value={{ request, setRequest }}>
      {children}
    </Enquiry.Provider>
  );
}

function useDisclosure() {
  const [open, setOpen] = useState(false);
  const button = useRef(null);
  useEffect(() => {
    if (!open) return;
    const outside = (e) => {
      if (!button.current?.contains(e.target)) setOpen(false);
    };
    const escape = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("click", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);
  return [
    open,
    { ref: button, "aria-expanded": open, onClick: () => setOpen(!open) },
  ];
}

export function Header() {
  const [open, toggle] = useDisclosure();
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const scroll = () => setSolid(scrollY > 40);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  return (
    <header className={`${open ? "open" : ""} ${solid ? "solid" : ""}`}>
      <a href="#home" className="logo">
        <svg>
          <use href="#mark" />
        </svg>
        COIRFIRM
      </a>
      <nav id="links">
        <a href="#collection">Collection</a>
        <a href="#material">Our Material</a>
        <a href="#finishes">Finishes</a>
        <a href="#interiors">Interiors</a>
        <a href="#trade">For Architects</a>
      </nav>
      <a className="pill outline" href="#contact">
        Get in touch{" "}
        <svg className="up">
          <use href="#arrow" />
        </svg>
      </a>
      <button
        id="menu"
        aria-controls="links"
        {...toggle}
        aria-label="Toggle navigation"
      ></button>
    </header>
  );
}

const surfaces = ["Sculpted coir fibre", "Structured Relief", "Bedroom surround"];
export function Hero() {
  const [slide, setSlide] = useState(0);
  const [open, toggle] = useDisclosure();
  const start = useRef(null);
  const scenes = useRef(null);
  function move(step) {
    setSlide((i) => (i + step + surfaces.length) % surfaces.length);
  }
  function swipe(e) {
    const dx = start.current.clientX - e.changedTouches[0].clientX;
    if (
      Math.abs(dx) > 60 &&
      Math.abs(dx) >
        Math.abs(start.current.clientY - e.changedTouches[0].clientY)
    )
      move(Math.sign(dx));
  }
  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    function scroll() {
      scenes.current.style.transform = motion.matches
        ? ""
        : "translateY(" + Math.min(innerHeight, scrollY) * 0.26 + "px)";
    }
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    motion.addEventListener("change", scroll);
    return () => {
      window.removeEventListener("scroll", scroll);
      motion.removeEventListener("change", scroll);
    };
  }, []);
  return (
    <section
      id="home"
      onTouchStart={(e) => (start.current = e.touches[0])}
      onTouchEnd={swipe}
    >
      <div className="scenes" ref={scenes}>
        <img
          className={slide === 0 ? "active" : ""}
          aria-hidden={slide !== 0}
          src="/assets/relief-satin.webp"
          fetchPriority="high"
          alt="Sunlit living room with a sculpted coir fibre wall"
        />
        <img
          className={slide === 1 ? "active" : ""}
          aria-hidden={slide !== 1}
          src="/assets/hero0.webp"
          alt="Charcoal relief wall in a lounge"
        />
        <img
          className={slide === 2 ? "active" : ""}
          aria-hidden={slide !== 2}
          src="/assets/bedroom-satin.webp"
          alt="Ribbed coir bedroom wall framing arched windows above a patterned headboard"
        />
      </div>
      <div className="intro">
        <div className="label">Natural coir fibre panels</div>
        <h1>
          Walls with
          <br />
          <i>character.</i>
        </h1>
        <p>
          Sculptural 3D wall panels crafted from 100% natural
          <br className="wide" /> coir fibre for contemporary interiors.
        </p>
        <div className="actions">
          <a className="pill" href="#collection">
            Explore collection{" "}
            <svg>
              <use href="#arrow" />
            </svg>
          </a>
          <a
            className="download"
            href="/assets/brochure.pdf"
            download="Coirfirm-Brochure.pdf"
          >
            <svg>
              <use href="#download" />
            </svg>{" "}
            Download brochure
          </a>
        </div>
      </div>
      <button id="spot" aria-label="Explore the featured surface" {...toggle}>
        +
      </button>
      <div id="note" hidden={!open}>
        <span>{surfaces[slide]}</span>
        <a href="#collection">View collection ↗</a>
      </div>
      <div className="rail">
        <a href="#collection" className="scroll">
          <svg>
            <use href="#arrow" />
          </svg>
          Scroll to explore
        </a>
        <div className="controls">
          <div
            className="counter"
            style={{ "--pos": slide * 100 + "%" }}
            aria-live="polite"
          >
            <span>0{slide + 1}</span>
            <div></div>03
          </div>
          <button
            className="circle prev"
            onClick={() => move(-1)}
            aria-label="Previous interior"
          >
            <svg>
              <use href="#arrow" />
            </svg>
          </button>
          <button
            className="circle next"
            onClick={() => move(1)}
            aria-label="Next interior"
          >
            <svg>
              <use href="#arrow" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}

const products = [
  ["Brick Relief", "Geometric"],
  ["Cross-line Composition", "Geometric"],
  ["TV Feature Wall", "Geometric"],
  ["Hexagon Relief", "Geometric", "Dark"],
  ["Structured Relief", "Geometric", "Dark"],
  ["Vertical Ribs", "Linear"],
  ["Diagonal Grooves", "Linear"],
  ["Wood-Inspired Profile", "Wood-inspired"],
];
const filters = ["All designs", "Geometric", "Linear", "Dark", "Wood-inspired"];

function Choices({ id, items, selected, onSelect }) {
  return (
    <div id={id}>
      {items.map((item) => (
        <button
          key={item}
          aria-pressed={selected === item}
          onClick={() => onSelect(item)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}

function PanelPhoto({ index, texture, alt = "" }) {
  const file = (texture ? "panel" : "room") + index + ".webp";
  return <img loading="lazy" alt={alt} src={"/assets/" + file} />;
}

export function Collection() {
  const [filter, setFilter] = useState(filters[0]);
  const [selected, select] = useState(0);
  const [texture, setTexture] = useState(false);
  const { setRequest } = useContext(Enquiry);
  const modal = useRef(null);
  const panel = products[selected][0];
  function show(i) {
    select(i);
    setTexture(false);
    modal.current.showModal();
  }
  return (
    <section id="collection" className="pad">
      <div className="label">Eight architectural profiles</div>
      <h2>
        The <i>collection</i>
      </h2>

      <Choices
        id="filters"
        items={filters}
        selected={filter}
        onSelect={setFilter}
      />
      <div id="gallery" key={filter}>
        {products.map(
          ([name, ...categories], i) =>
            (filter === filters[0] || categories.includes(filter)) && (
              <button className="card" key={name} onClick={() => show(i)}>
                <span className="photo">
                  <PanelPhoto index={i} texture={false} />
                  <PanelPhoto index={i} texture={true} />
                </span>
                <svg className="up">
                  <use href="#arrow" />
                </svg>
                {name}
              </button>
            )
        )}
      </div>
      <dialog
        ref={modal}
        aria-labelledby="name"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close();
        }}
      >
        <button
          aria-label="Close"
          className="close"
          onClick={() => modal.current.close()}
        >
          ×
        </button>
        <span className="panel-view">
          <PanelPhoto
            index={selected}
            texture={texture}
            alt={panel + (texture ? " texture" : " installation")}
          />
        </span>
        <div>
          <div className="label">Coir fibre panel</div>
          <h3 id="name">{panel}</h3>
          <p>₹300 / sq. ft. · 2 × 2 ft &amp; 8 × 4 ft</p>
          <button id="swap" onClick={() => setTexture(!texture)}>
            {texture ? "View in room" : "View texture"}
          </button>
          <a
            className="pill dark"
            href="#contact"
            onClick={() => {
              modal.current.close();
              setRequest({ subject: "Panel sample", detail: panel });
            }}
          >
            Request sample ↗
          </a>
        </div>
      </dialog>
    </section>
  );
}

const tones = {
  Plain: "none",
  Wood: "sepia(.42) saturate(1.6) brightness(.8)",
  Oil: "contrast(1.25) brightness(.68)",
  Acrylic: "grayscale(1) brightness(.65)",
};
export function Finishes() {
  const [tone, setTone] = useState("Plain");
  const { setRequest } = useContext(Enquiry);
  return (
    <section id="finishes" className="split">
      <div>
        <div className="label">Surface finishes</div>
        <h2>
          Find your <i>tone.</i>
        </h2>
        <p>
          Compare four treatments on the Vertical Ribs profile. These digital
          previews are approximate. Request a physical sample to check colour
          and texture in your space.
        </p>
        <Choices
          id="tones"
          items={Object.keys(tones)}
          selected={tone}
          onSelect={setTone}
        />
        <a
          className="pill dark"
          onClick={() =>
            setRequest({ subject: "Sample kit", detail: tone + " finish" })
          }
          href="#contact"
        >
          Request sample kit{" "}
          <svg className="up">
            <use href="#arrow" />
          </svg>
        </a>
      </div>
      <svg
        className="preview"
        role="img"
        aria-label="Vertical Ribs finish preview"
        viewBox="0 0 561 498"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <clipPath id="wall">
            <path d="M79 60L561 11V201Q504 193 500 236L538 239V347L530 348Q529 317 496 321L499 305L454 312L422 307L421 316L382 311L379 319L253 318Q244 318 242 335L229 362L164 359Q94 361 90 381L88 343L80 340Z M543 239H561V351L543 348Z" />
          </clipPath>
        </defs>
        <image width="561" height="498" href="/assets/room5.webp" />
        <g clipPath="url(#wall)">
          <image
            id="treated"
            style={{ filter: tones[tone] }}
            width="561"
            height="498"
            href="/assets/room5.webp"
          />
        </g>
      </svg>
    </section>
  );
}

export function Trade() {
  const { setRequest } = useContext(Enquiry);
  const [width, setWidth] = useState("12");
  const [height, setHeight] = useState("10");
  const area = width * height;
  const valid = width >= 0.01 && height >= 0.01 && Number.isFinite(area * 300);
  const estimate = valid
    ? Number(area.toFixed(4)) +
      " sq. ft. · ₹" +
      (area * 300).toLocaleString("en-IN", { maximumFractionDigits: 2 })
    : "Enter two positive dimensions";
  return (
    <section id="trade" className="pad">
      <div>
        <div className="label">For architects</div>
        <h2>
          Plan your <i>wall.</i>
        </h2>
        <p>
          Choose 2 × 2 ft tiles or 8 × 4 ft sheets. For custom dimensions, send
          the studio your elevation drawings.
        </p>
        <a
          className="download"
          href="/assets/brochure.pdf"
          download="Coirfirm-Brochure.pdf"
        >
          <svg>
            <use href="#download" />
          </svg>{" "}
          Download brochure
        </a>
      </div>
      <div className="calc">
        <h3>Material estimate</h3>
        <div className="pair">
          <label>
            Width (ft)
            <input
              type="number"
              min="0.01"
              step="any"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
            />
          </label>
          <label>
            Height (ft)
            <input
              type="number"
              min="0.01"
              step="any"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
            />
          </label>
        </div>
        <output aria-live="polite">{estimate}</output>
        <small>₹300 per sq. ft. before waste, installation and delivery.</small>
        <a
          className="pill dark"
          href="#contact"
          hidden={!valid}
          onClick={() =>
            setRequest({
              subject: "Project quote",
              detail: `${width} ft × ${height} ft, ${estimate}`,
            })
          }
        >
          Request a quote{" "}
          <svg className="up">
            <use href="#arrow" />
          </svg>
        </a>
      </div>
    </section>
  );
}

export function Contact() {
  const { request } = useContext(Enquiry);
  const { subject, detail } = request || {};
  const query = request
    ? "?" +
      new URLSearchParams({
        subject,
        body: `Hello Coirfirm,\n\nI would like to request a ${subject.toLowerCase()} for ${detail}. Please share availability and pricing.\n`,
      })
        .toString()
        .replaceAll("+", "%20")
    : "";
  return (
    <footer id="contact" className="pad">
      <div className="label">Contact the studio</div>
      <h2>
        Get in <i>touch.</i>
      </h2>
      <p id="request">
        {request &&
          `${subject} · ${detail}. Select the email address below to open your draft.`}
      </p>
      <a id="mail" href={"mailto:studio@coirfirm.com" + query}>
        studio@coirfirm.com ↗
      </a>
      <a href="tel:+914842398100">+91 484 239 8100</a>
      <div className="end">
        <span>© 2026 COIRFIRM</span>
        <a href="#home">Back to top ↑</a>
      </div>
    </footer>
  );
}

const interiors = [
  [
    "Illuminated ceiling",
    "Bands of light trace the curve of a coir canopy and meet slender battens above the sofa.",
  ],
  [
    "Bedroom surround",
    "Dark vertical ribs frame the arched windows behind a patterned headboard.",
  ],
  [
    "Mysore wall art",
    "A Dasara procession unfolds across the natural grain of a single coir panel.",
  ],
  [
    "Vaulted ceiling",
    "Fine shadow lines meet at the ridge, echoing the shape of the window below.",
  ],
];

export function Interiors() {
  return (
    <section id="interiors" className="pad">
      <div className="label">Interior concepts</div>
      <h2>
        Coir in <i>context.</i>
      </h2>
      <div className="lookbook">
        {[2, 0, 1, 3].map((id, i) => {
          const [title, description] = interiors[id];
          return (
            <figure key={id}>
              <img
                loading="lazy"
                width="766"
                height="508"
                src={`/assets/interior${id}.webp`}
                alt={title}
              />
              <figcaption>
                <h3>
                  <span>0{i + 1}</span>
                  {title}
                </h3>
                <p>{description}</p>
              </figcaption>
            </figure>
          );
        })}
      </div>
    </section>
  );
}

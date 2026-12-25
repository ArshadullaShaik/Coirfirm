"use client";

import {
  createContext,
  useContext,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";

import { products, panels, rate } from "./products";

const Enquiry = createContext(null);

const SCENES = {
  "relief-satin": {
    w: 1672,
    h: 941,
    items: [
      ["beam", 460, 320, 420, 280, -24, 0],
      ["bulb", 922, 556, 210, 0.24],
    ],
  },
  hero0: {
    w: 1672,
    h: 941,
    items: [
      ["beam", 540, 320, 440, 290, -24, 0],
      ["beam", 960, 460, 380, 240, -20, 0.2],
    ],
  },
  "bedroom-satin": {
    w: 1672,
    h: 941,
    items: [
      ["bulb", 58, 398, 190, 0],
      ["bulb", 728, 399, 190, 0.2],
      ["beam", 1230, 320, 450, 250, -18, 0.34],
    ],
  },
  room0: {
    w: 884,
    h: 887,
    items: [["beam", 320, 320, 280, 260, -22, 0]],
  },
  room1: {
    w: 543,
    h: 558,
    items: [
      ["spot", 131, 40, 95, 310, 0],
      ["spot", 276, 30, 95, 320, 0.16],
      ["spot", 430, 19, 95, 330, 0.32],
    ],
  },
  room2: {
    w: 884,
    h: 887,
    items: [["beam", 220, 340, 250, 260, -24, 0]],
  },
  room3: {
    w: 528,
    h: 474,
    items: [
      ["spot", 129, 23, 100, 300, 0],
      ["spot", 417, 23, 100, 300, 0.2],
    ],
  },
  room4: {
    w: 537,
    h: 561,
    items: [
      ["spot", 147, 33, 100, 330, 0],
      ["spot", 412, 13, 100, 340, 0.2],
    ],
  },
  room5: {
    w: 561,
    h: 498,
    items: [
      ["spot", 161, 35, 95, 280, 0],
      ["spot", 392, 10, 95, 295, 0.18],
      ["bulb", 505, 224, 115, 0.34],
    ],
  },
  room6: {
    w: 555,
    h: 555,
    width: 10,
    items: [
      ["line", 122, 42, 488, 72, 0],
      ["spot", 420, 20, 95, 290, 0.24],
    ],
  },
  room7: {
    w: 606,
    h: 546,
    width: 10,
    items: [
      ["line", 85, 55, 85, 273, 0],
      ["spot", 486, 18, 105, 295, 0.22],
    ],
  },
  panel6: {
    w: 100,
    h: 100,
    items: [["beam", 36, 36, 42, 42, -38, 0]],
  },
  interior0: {
    w: 766,
    h: 508,
    width: 6,
    clip: "M16 218C52 30 218-8 383-8s331 38 367 226v50H16Z",
    arc: "M22 184C68 24 220-4 383-4s315 28 361 188",
    battenY: 274,
    items: [
      ["beam", 383, 130, 320, 120, 0, 0.08],
      ["line", 22, 183, 129, 267, 0.08],
      ["line", 41, 126, 189, 267, 0.14],
      ["line", 98, 73, 249, 267, 0.2],
      ["line", 196, 28, 310, 267, 0.26],
      ["line", 318, 0, 372, 268, 0.32],
      ["line", 452, 0, 432, 267, 0.38],
      ["line", 587, 36, 500, 268, 0.44],
      ["line", 692, 95, 566, 268, 0.5],
      ["line", 740, 160, 633, 267, 0.56],
    ],
  },
  interior1: {
    w: 766,
    h: 508,
    items: [
      ["bulb", 85, 198, 115, 0],
      ["bulb", 681, 200, 115, 0.22],
    ],
  },
  interior2: {
    w: 766,
    h: 508,
    items: [
      ["spot", 216, 50, 125, 310, 0],
      ["spot", 385, 50, 125, 310, 0.18],
      ["spot", 558, 50, 125, 310, 0.36],
    ],
  },
  interior3: {
    w: 766,
    h: 508,
    items: [
      ["beam", 190, 235, 210, 130, -24, 0],
      ["beam", 415, 395, 210, 110, 0, 0.22],
    ],
  },
};

function smoothstep(t) {
  const c = Math.max(0, Math.min(1, t));
  return c * c * (3 - 2 * c);
}

export function Enquiries({ children }) {
  const [request, setRequest] = useState(null);
  const [lightMode, setLightMode] = useState("scroll");
  const [modeSeq, setModeSeq] = useState(0);
  const registry = useRef(new Map());
  const roRef = useRef(null);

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

  useEffect(() => {
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight || 900;
      const items = [];
      for (const [el, opts] of registry.current) {
        items.push([el, opts, el.getBoundingClientRect()]);
      }
      for (const [el, opts, rect] of items) {
        if (!rect.width && !rect.height) continue;
        let level = 1;
        if (opts.local !== null) {
          level = opts.local;
        } else if (lightMode === "off") {
          level = 0;
        } else if (lightMode === "on" || motion.matches) {
          level = 1;
        } else if (opts.hero) {
          const leave = (rect.bottom - vh * 0.14) / (vh * 0.62);
          const enter = smoothstep(window.scrollY / (vh * 0.16));
          level = opts.heroReady
            ? 0.15 + (0.61 + 0.24 * enter) * smoothstep(leave)
            : 0.2;
        } else {
          const span = Math.min(Math.max(rect.height * 0.72, 140), vh * 0.46);
          const enter = (vh * 0.96 - rect.top) / span;
          const exit =
            rect.bottom < vh * 0.24
              ? (rect.bottom - vh * 0.04) / (vh * 0.2)
              : 1;
          level = smoothstep(Math.min(enter, exit));
        }
        const value = level.toFixed(3);
        if (el.style.getPropertyValue("--light") !== value)
          el.style.setProperty("--light", value);
        const lit = level >= 0.45;
        if (opts.lastLit !== lit) el.dataset.lit = lit ? "on" : "off";
        if (opts.onLit && opts.lastLit !== lit) {
          opts.lastLit = lit;
          opts.onLit(lit);
        }
      }
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    const ro = new ResizeObserver(schedule);
    roRef.current = ro;
    for (const el of registry.current.keys()) ro.observe(el);
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });
    motion.addEventListener("change", schedule);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      roRef.current = null;
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, [lightMode, modeSeq]);

  function cycleLights() {
    setLightMode((m) =>
      m === "scroll" ? "off" : m === "off" ? "on" : "scroll"
    );
    setModeSeq((s) => s + 1);
  }

  return (
    <Enquiry.Provider
      value={{
        request,
        setRequest,
        lightMode,
        modeSeq,
        cycleLights,
        registry,
        roRef,
      }}
    >
      {children}
    </Enquiry.Provider>
  );
}

export function FixtureOverlays({ scene }) {
  const uid = useId().replace(/:/g, "");
  const cfg = SCENES[scene];
  if (!cfg) return null;
  const lineWidth = cfg.width || Math.max(4, cfg.w * 0.008);
  const renderLayer = (isGlow) => {
    const p = `${uid}-${isGlow ? "g" : "m"}`;
    const clipId = cfg.clip ? `${p}-clip` : null;
    const renderItem = (item, idx) => {
      const kind = item[0];
      if (kind === "spot") {
        const [, x, y, rx, ry, start] = item;
        const cone = `${x - rx * 0.12},${y} ${x + rx * 0.12},${y} ${x + rx},${
          y + ry
        } ${x - rx},${y + ry}`;
        const outer = `${x - rx * 0.2},${y} ${x + rx * 0.2},${y} ${
          x + rx * 1.4
        },${y + ry} ${x - rx * 1.4},${y + ry}`;
        return (
          <g key={idx} className="lit-fix" style={{ "--start": start }}>
            <ellipse
              cx={x}
              cy={y}
              rx={rx * 0.42}
              ry={rx * 0.24}
              fill={`url(#${p}-puck)`}
            />
            <polygon points={outer} fill={`url(#${p}-cone2)`} />
            <polygon points={cone} fill={`url(#${p}-cone1)`} />
          </g>
        );
      }
      if (kind === "bulb") {
        const [, x, y, r, start] = item;
        return (
          <g key={idx} className="lit-fix" style={{ "--start": start }}>
            <circle cx={x} cy={y} r={r} fill={`url(#${p}-halo)`} />
            <circle cx={x} cy={y} r={r * 0.36} fill={`url(#${p}-core)`} />
          </g>
        );
      }
      if (kind === "beam") {
        const [, x, y, rx, ry, rot, start] = item;
        return (
          <ellipse
            key={idx}
            className="lit-fix"
            style={{ "--start": start }}
            cx={x}
            cy={y}
            rx={rx}
            ry={ry}
            transform={`rotate(${rot} ${x} ${y})`}
            fill={`url(#${p}-beam)`}
          />
        );
      }
      return null;
    };
    const lines = cfg.items.filter(([k]) => k === "line");
    return (
      <svg
        className={isGlow ? "lit-svg-glow" : "lit-svg-mask"}
        viewBox={`0 0 ${cfg.w} ${cfg.h}`}
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <defs>
          {clipId && (
            <clipPath id={clipId}>
              <path d={cfg.clip} />
            </clipPath>
          )}
          <radialGradient id={`${p}-puck`}>
            <stop
              offset="0%"
              stopColor={isGlow ? "#fff8e6" : "#101114"}
              stopOpacity={isGlow ? 0.72 : 0.9}
            />
            <stop
              offset="55%"
              stopColor={isGlow ? "#ffd286" : "#101114"}
              stopOpacity={isGlow ? 0.3 : 0.42}
            />
            <stop
              offset="100%"
              stopColor={isGlow ? "#ffd286" : "#101114"}
              stopOpacity="0"
            />
          </radialGradient>
          <linearGradient id={`${p}-cone1`} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={isGlow ? "#ffd08a" : "#121318"}
              stopOpacity={isGlow ? 0.28 : 0.56}
            />
            <stop
              offset="45%"
              stopColor={isGlow ? "#ffb866" : "#121318"}
              stopOpacity={isGlow ? 0.14 : 0.24}
            />
            <stop
              offset="100%"
              stopColor={isGlow ? "#ffb866" : "#121318"}
              stopOpacity="0"
            />
          </linearGradient>
          <linearGradient id={`${p}-cone2`} x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="0%"
              stopColor={isGlow ? "#ffd08a" : "#121318"}
              stopOpacity={isGlow ? 0.12 : 0.28}
            />
            <stop
              offset="100%"
              stopColor={isGlow ? "#ffb866" : "#121318"}
              stopOpacity="0"
            />
          </linearGradient>
          <radialGradient id={`${p}-core`}>
            <stop
              offset="0%"
              stopColor={isGlow ? "#fff4d4" : "#121010"}
              stopOpacity={isGlow ? 0.75 : 0.92}
            />
            <stop
              offset="55%"
              stopColor={isGlow ? "#ffc266" : "#121010"}
              stopOpacity={isGlow ? 0.35 : 0.48}
            />
            <stop
              offset="100%"
              stopColor={isGlow ? "#ffc266" : "#121010"}
              stopOpacity="0"
            />
          </radialGradient>
          <radialGradient id={`${p}-halo`}>
            <stop
              offset="0%"
              stopColor={isGlow ? "#ffc266" : "#121216"}
              stopOpacity={isGlow ? 0.28 : 0.44}
            />
            <stop
              offset="100%"
              stopColor={isGlow ? "#ffa448" : "#121216"}
              stopOpacity="0"
            />
          </radialGradient>
          <radialGradient id={`${p}-beam`}>
            <stop
              offset="0%"
              stopColor={isGlow ? "#ffe4b2" : "#101216"}
              stopOpacity={isGlow ? 0.32 : 0.52}
            />
            <stop
              offset="58%"
              stopColor={isGlow ? "#ffc67e" : "#101216"}
              stopOpacity={isGlow ? 0.12 : 0.18}
            />
            <stop
              offset="100%"
              stopColor={isGlow ? "#ffc67e" : "#101216"}
              stopOpacity="0"
            />
          </radialGradient>
        </defs>
        {cfg.arc && (
          <path
            className="svg-arc"
            d={cfg.arc}
            fill="none"
            stroke={
              isGlow ? "rgba(255, 206, 132, 0.34)" : "rgba(22, 18, 16, 0.56)"
            }
            strokeWidth={lineWidth * 3.4}
            strokeLinecap="butt"
          />
        )}
        {cfg.items.map(renderItem)}
        {lines.length > 0 && (
          <g clipPath={clipId ? `url(#${clipId})` : undefined}>
            {lines.map(([, x1, y1, x2, y2, start], idx) => (
              <g
                key={idx}
                className="lit-fix svg-strip"
                style={{ "--start": start }}
              >
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={
                    isGlow
                      ? "rgba(255, 204, 128, 0.2)"
                      : "rgba(26, 20, 16, 0.36)"
                  }
                  strokeWidth={lineWidth * 2.4}
                  strokeLinecap="butt"
                />
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={
                    isGlow
                      ? "rgba(255, 240, 204, 0.34)"
                      : "rgba(28, 22, 18, 0.74)"
                  }
                  strokeWidth={lineWidth * 0.85}
                  strokeLinecap="butt"
                />
              </g>
            ))}
          </g>
        )}
        {cfg.battenY && (
          <g opacity={isGlow ? 0.4 : 0.6}>
            {lines.map(([, , , x2, , start], idx) => (
              <circle
                key={`b-${idx}`}
                className="lit-fix"
                style={{ "--start": start }}
                cx={x2}
                cy={cfg.battenY}
                r={lineWidth * 3.2}
                fill={`url(#${p}-core)`}
              />
            ))}
          </g>
        )}
      </svg>
    );
  };
  return (
    <>
      <span className="lit-twilight" aria-hidden="true" />
      <span className="lit-mask-layer" aria-hidden="true">
        {renderLayer(false)}
      </span>
      <span className="lit-glow-layer" aria-hidden="true">
        {renderLayer(true)}
      </span>
    </>
  );
}

export function LitScene({
  scene,
  className = "",
  hero = false,
  toggleLabel,
  children,
}) {
  const { lightMode, modeSeq, registry, roRef } = useContext(Enquiry);
  const [local, setLocal] = useState(null);
  const [lit, setLit] = useState(true);
  const ref = useRef(null);

  useEffect(() => {
    setLocal(null);
  }, [modeSeq]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const entry = {
      hero,
      heroReady: false,
      local,
      lastLit: null,
      onLit: setLit,
    };
    registry.current.set(el, entry);
    roRef.current?.observe(el);
    window.dispatchEvent(new Event("resize"));
    let timer = 0;
    if (hero) {
      timer = window.setTimeout(() => {
        entry.heroReady = true;
        window.dispatchEvent(new Event("resize"));
      }, 60);
    }
    return () => {
      if (timer) clearTimeout(timer);
      roRef.current?.unobserve(el);
      registry.current.delete(el);
    };
  }, [hero, local, lightMode, registry, roRef]);

  function toggleLocal(e) {
    e.preventDefault();
    e.stopPropagation();
    const cur =
      parseFloat(ref.current?.style.getPropertyValue("--light") || "1") >= 0.45;
    setLocal(cur ? 0 : 1);
  }

  return (
    <span
      ref={ref}
      className={`lit-scene ${className}`}
      data-manual={local !== null || lightMode !== "scroll" ? "1" : undefined}
    >
      <span className="lit-media">{children}</span>
      <FixtureOverlays scene={scene} />
      {toggleLabel && (
        <button
          type="button"
          className="lamp-btn"
          aria-pressed={lit}
          aria-label={`Toggle lights for ${toggleLabel}`}
          onClick={toggleLocal}
        >
          <span className="lamp-dot" aria-hidden="true" />
          <span>{lit ? "Light on" : "Light off"}</span>
        </button>
      )}
    </span>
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
    { ref: button, "aria-expanded": open, onClick: () => setOpen((o) => !o) },
  ];
}

export function Header() {
  const [open, toggle] = useDisclosure();
  const [solid, setSolid] = useState(false);
  const { lightMode, cycleLights } = useContext(Enquiry);
  useEffect(() => {
    const scroll = () => setSolid(scrollY > 40);
    scroll();
    window.addEventListener("scroll", scroll, { passive: true });
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  const lightText =
    lightMode === "scroll" ? "Scroll" : lightMode === "off" ? "Off" : "On";
  return (
    <header className={`${open ? "open" : ""} ${solid ? "solid" : ""}`}>
      <a href="#home" className="logo">
        <svg>
          <use href="#mark" />
        </svg>
        CoirFirm
      </a>
      <nav id="links">
        <a href="#collection">Collection</a>
        <a href="#material">Our Material</a>
        <a href="#finishes">Finishes</a>
        <a href="#interiors">Interiors</a>
        <a href="#trade">For Architects</a>
      </nav>
      <div className="header-actions">
        <button
          type="button"
          className={`pill outline light-switch mode-${lightMode}`}
          onClick={cycleLights}
          aria-label={`Room lights mode: ${lightText}. Click to switch.`}
          title={`Room lights: ${lightText}`}
        >
          <span className="lamp-dot" aria-hidden="true" />
          <span className="light-copy">Lights · {lightText}</span>
        </button>
        <a className="pill outline" href="#contact">
          Get in touch{" "}
          <svg className="up">
            <use href="#arrow" />
          </svg>
        </a>
      </div>
      <button
        id="menu"
        aria-controls="links"
        {...toggle}
        aria-label="Toggle navigation"
      ></button>
    </header>
  );
}

const heroScenes = ["relief-satin", "hero0", "bedroom-satin"];
export function Hero() {
  const [slide, setSlide] = useState(0);
  const start = useRef(null);
  const scenes = useRef(null);
  const { lightMode, modeSeq, registry, roRef } = useContext(Enquiry);
  const [heroLocal, setHeroLocal] = useState(null);
  const [heroLit, setHeroLit] = useState(true);

  useEffect(() => {
    setHeroLocal(null);
  }, [modeSeq]);

  useEffect(() => {
    const el = scenes.current;
    if (!el) return;
    const entry = {
      hero: true,
      heroReady: false,
      local: heroLocal,
      lastLit: null,
      onLit: setHeroLit,
    };
    registry.current.set(el, entry);
    roRef.current?.observe(el);
    window.dispatchEvent(new Event("resize"));
    const timer = window.setTimeout(() => {
      entry.heroReady = true;
      window.dispatchEvent(new Event("resize"));
    }, 60);
    return () => {
      clearTimeout(timer);
      roRef.current?.unobserve(el);
      registry.current.delete(el);
    };
  }, [heroLocal, lightMode, registry, roRef]);

  function move(step) {
    setSlide((i) => (i + step + heroScenes.length) % heroScenes.length);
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
    if (motion.matches) return;
    let id = 0;
    const startTimer = () => {
      clearTimeout(id);
      if (!document.hidden && !motion.matches)
        id = window.setTimeout(
          () => setSlide((i) => (i + 1) % heroScenes.length),
          4500
        );
    };
    const onVis = () => (document.hidden ? clearTimeout(id) : startTimer());
    const onMotion = () => (motion.matches ? clearTimeout(id) : startTimer());
    startTimer();
    document.addEventListener("visibilitychange", onVis);
    motion.addEventListener("change", onMotion);
    return () => {
      clearTimeout(id);
      document.removeEventListener("visibilitychange", onVis);
      motion.removeEventListener("change", onMotion);
    };
  }, [slide]);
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
      <div
        className="scenes lit-scene"
        ref={scenes}
        data-manual={
          heroLocal !== null || lightMode !== "scroll" ? "1" : undefined
        }
      >
        <div className="lit-media">
          <img
            className={slide === 0 ? "active" : ""}
            aria-hidden={slide !== 0}
            src="/assets/relief-satin.webp?v=5"
            fetchPriority="high"
            alt="Sunlit living room with a sculpted coir fibre wall"
          />
          <img
            className={slide === 1 ? "active" : ""}
            aria-hidden={slide !== 1}
            fetchPriority="low"
            src="/assets/hero0.webp?v=2"
            alt="Charcoal relief wall in a lounge"
          />
          <img
            className={slide === 2 ? "active" : ""}
            aria-hidden={slide !== 2}
            fetchPriority="low"
            src="/assets/bedroom-satin.webp"
            alt="Ribbed coir bedroom wall framing arched windows above a patterned headboard"
          />
        </div>
        <FixtureOverlays scene={heroScenes[slide]} />
      </div>
      <div className="intro">
        <div className="label">Natural coir fibre wall panels</div>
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
            aria-label="Previous room"
            onClick={() => move(-1)}
          >
            <svg>
              <use href="#arrow" />
            </svg>
          </button>
          <button
            className="circle next"
            aria-label="Next room"
            onClick={() => move(1)}
          >
            <svg>
              <use href="#arrow" />
            </svg>
          </button>
          <button
            type="button"
            className={`circle lamp-circle ${heroLit ? "lit-on" : ""}`}
            aria-pressed={heroLit}
            aria-label={
              heroLit ? "Turn hero lights off" : "Turn hero lights on"
            }
            title={heroLit ? "Turn hero lights off" : "Turn hero lights on"}
            onClick={() => {
              const cur =
                parseFloat(
                  scenes.current?.style.getPropertyValue("--light") || "1"
                ) >= 0.45;
              setHeroLocal(cur ? 0 : 1);
            }}
          >
            <span className="lamp-dot" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}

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
        Wall panel <i>collection</i>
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
              <a
                href={panels[i].path}
                className="card"
                aria-label={name}
                aria-haspopup="dialog"
                key={name}
                onClick={(event) => {
                  if (
                    event.metaKey ||
                    event.ctrlKey ||
                    event.shiftKey ||
                    event.altKey ||
                    !modal.current?.showModal
                  )
                    return;
                  event.preventDefault();
                  show(i);
                }}
              >
                <LitScene className="photo" scene={`room${i}`}>
                  <PanelPhoto
                    index={i}
                    texture={false}
                    alt={name + " coir wall panels in a room"}
                  />
                  <PanelPhoto
                    index={i}
                    texture={true}
                    alt={name + " coir fibre texture"}
                  />
                </LitScene>
                <svg className="up">
                  <use href="#arrow" />
                </svg>
                {name}
              </a>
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
        <LitScene
          key={selected}
          className="panel-view"
          scene={texture ? "panel6" : `room${selected}`}
          toggleLabel={panel}
        >
          <PanelPhoto
            index={selected}
            texture={texture}
            alt={panel + (texture ? " texture" : " installation")}
          />
        </LitScene>
        <div>
          <div className="label">Coir fibre panel</div>
          <h3 id="name">{panel}</h3>
          <p>₹{rate} / sq. ft. · 2 × 2 ft &amp; 8 × 4 ft</p>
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
          <a className="spec-link" href={panels[selected].path}>
            Full specifications →
          </a>
        </div>
      </dialog>
    </section>
  );
}

const tones = {
  Plain: {
    filter: "brightness(1.14) saturate(0.74) contrast(0.94)",
    swatch: "#cfb084",
    note: "Unfinished natural coir fibre — light, matte honey-straw tone.",
  },
  Wood: {
    filter:
      "sepia(0.38) hue-rotate(-20deg) saturate(1.55) brightness(0.52) contrast(1.22)",
    swatch: "#5f341d",
    note: "Deep walnut-toned timber stain with darkened bevel contrast.",
  },
  Oil: {
    filter: "saturate(1.38) contrast(1.48) brightness(0.68)",
    swatch: "#8c5319",
    sheen: true,
    note: "Hand-rubbed oil coat — rich amber depth with a subtle satin sheen.",
  },
  Acrylic: {
    filter: "grayscale(0.92) contrast(1.32) brightness(0.42)",
    swatch: "#33373a",
    note: "Matte mineral-slate acrylic coating for bold architectural contrast.",
  },
};
export function Finishes() {
  const [tone, setTone] = useState("Plain");
  const { setRequest } = useContext(Enquiry);
  const activeTone = tones[tone];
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
        <div id="tones" role="group" aria-label="Surface finishes">
          {Object.entries(tones).map(([name, cfg]) => (
            <button
              key={name}
              aria-pressed={tone === name}
              onClick={() => setTone(name)}
            >
              <span
                className="tone-swatch"
                style={{ background: cfg.swatch }}
                aria-hidden="true"
              />
              {name}
            </button>
          ))}
        </div>
        <p className="tone-note" aria-live="polite">
          {activeTone.note}
        </p>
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
      <LitScene
        className="preview"
        scene="room5"
        toggleLabel="Vertical Ribs finishes"
      >
        <svg
          className="preview-svg"
          role="img"
          aria-label={`Vertical Ribs ${tone} finish preview`}
          viewBox="0 0 561 498"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <clipPath id="wall">
              <path d="M79 60L561 11V201Q504 193 500 236L538 239V347L530 348Q529 317 496 321L499 305L454 312L422 307L421 316L382 311L379 319L253 318Q244 318 242 335L229 362L164 359Q94 361 90 381L88 343L80 340Z M543 239H561V351L543 348Z" />
            </clipPath>
            <linearGradient id="oil-sheen" x1="0" y1="0" x2="1" y2="0.4">
              <stop offset="0%" stopColor="#fff3d6" stopOpacity="0" />
              <stop offset="45%" stopColor="#ffe5ae" stopOpacity="0.22" />
              <stop offset="68%" stopColor="#ffd180" stopOpacity="0.12" />
              <stop offset="100%" stopColor="#fff3d6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <image width="561" height="498" href="/assets/room5.webp" />
          <g clipPath="url(#wall)">
            <image
              id="treated"
              style={{ filter: activeTone.filter }}
              width="561"
              height="498"
              href="/assets/room5.webp"
            />
            {activeTone.sheen && (
              <rect
                width="561"
                height="498"
                fill="url(#oil-sheen)"
                style={{ mixBlendMode: "screen" }}
              />
            )}
          </g>
        </svg>
      </LitScene>
    </section>
  );
}

export function Trade() {
  const { setRequest } = useContext(Enquiry);
  const [width, setWidth] = useState("12");
  const [height, setHeight] = useState("10");
  const area = width * height;
  const valid = width >= 0.01 && height >= 0.01 && Number.isFinite(area * rate);
  const estimate = valid
    ? Number(area.toFixed(4)) +
      " sq. ft. · ₹" +
      (area * rate).toLocaleString("en-IN", { maximumFractionDigits: 2 })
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
        <small>
          ₹{rate} per sq. ft. before waste, installation and delivery.
        </small>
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
        body: `Hello CoirFirm,\n\nI would like to request a ${subject.toLowerCase()} for ${detail}. Please share availability and pricing.\n`,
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
      <a id="mail" href={"mailto:sales@coirfirm.com" + query}>
        sales@coirfirm.com ↗
      </a>
      <a href="tel:+917989053744">+91 79890 53744</a>
      <a href="tel:+919390662902">+91 93906 62902</a>
      <div className="end">
        <span>© 2026 CoirFirm</span>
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
              <LitScene
                className="lookbook-frame"
                scene={`interior${id}`}
                toggleLabel={title}
              >
                <img
                  loading="lazy"
                  width="766"
                  height="508"
                  src={`/assets/interior${id}.webp`}
                  alt={title}
                />
              </LitScene>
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

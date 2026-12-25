export const products = [
  ["Brick Relief", "Geometric"],
  ["Cross-line Composition", "Geometric"],
  ["TV Feature Wall", "Geometric"],
  ["Hexagon Relief", "Geometric", "Dark"],
  ["Structured Relief", "Geometric", "Dark"],
  ["Vertical Ribs", "Linear"],
  ["Diagonal Grooves", "Linear"],
  ["Wood-Inspired Profile", "Wood-inspired"],
];

export const rate = 300;
export const sizes = ["2 × 2 ft", "8 × 4 ft"];
export const finishes = ["Plain", "Wood", "Oil", "Acrylic"];
export const exclusions = "Waste, installation and delivery are excluded.";

const descriptions = [
  "Staggered rectangular blocks create a brick pattern with recessed joints. Side lighting brings out the bevels behind a sofa or along a reception wall.",
  "Intersecting diagonal bands form a repeating geometric pattern. Centre the crossing lines behind a seating area to anchor the room.",
  "A flat, warm-toned surface shows the irregular grain of pressed coir fibre. Pair it with a floating console to frame a television.",
  "Large hexagons meet along narrow recessed lines. The dark finish shown here makes the honeycomb pattern stand out against light upholstery.",
  "Alternating horizontal and vertical bars form a basketweave relief. Light from the side casts short shadows across the raised sections.",
  "Straight vertical grooves draw the eye upwards. Run the ribs from floor to ceiling or frame a window behind a headboard.",
  "Parallel diagonal channels cut across the natural grain. Repeat the same angle across adjacent panels for a continuous feature wall.",
  "Broad, angled bands give this coir fibre surface the appearance of timber planks. Pair the warm grain with plain walls or neutral fabrics.",
];

export const panels = products.map(([name, ...categories], index) => {
  const slug = name.toLowerCase().replaceAll(" ", "-");
  return {
    name,
    slug,
    categories,
    description: descriptions[index],
    path: "/panels/" + slug,
    texture: "/assets/panel" + index + ".webp",
    room: "/assets/room" + index + ".webp",
  };
});

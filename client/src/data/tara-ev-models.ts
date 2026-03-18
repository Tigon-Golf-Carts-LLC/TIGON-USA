export interface TaraEvModel {
  slug: string;
  name: string;
  series: string;
  tagline: string;
  description: string;
  price: string;
  seats: string;
  range: string;
  topSpeed: string;
  driveType: string;
  image: string;
  features: string[];
  specs: { label: string; value: string }[];
  tigoUrl: string;
  category: string;
}

const COMING_SOON = "https://tigongolfcarts.com/wp-content/uploads/2024/11/TIGON-GOLF-CARTS-IMAGES-COMING-SOON.jpg";
const TIGO_URL = "https://tigongolfcarts.com/";

export const taraEvModels: TaraEvModel[] = [
  {
    slug: "spirit-air",
    name: "SPIRIT AIR",
    series: "SPIRIT AIR",
    tagline: "Light, agile, and built for the everyday.",
    description: "The TARA EV Spirit Air is a lightweight, nimble electric vehicle designed for effortless daily mobility. Compact and efficient, the Spirit Air delivers a smooth, quiet ride for neighborhood cruising, golf courses, and community travel — all with zero emissions.",
    price: "Call for Pricing",
    seats: "2",
    range: "Call for Details",
    topSpeed: "Call for Details",
    driveType: "Rear-Wheel Drive",
    image: COMING_SOON,
    category: "Spirit",
    features: [
      "Lightweight Compact Design",
      "AC Electric Motor",
      "Lithium Battery",
      "LED Lighting",
      "Digital Display",
      "Smooth Quiet Ride",
      "Low Maintenance",
      "Zero Emissions",
    ],
    specs: [
      { label: "Motor", value: "AC Electric Motor" },
      { label: "Battery", value: "Lithium" },
      { label: "Seating", value: "2 Passengers" },
      { label: "Drive", value: "Rear-Wheel Drive" },
    ],
    tigoUrl: TIGO_URL,
  },
  {
    slug: "spirit-plus",
    name: "SPIRIT PLUS",
    series: "SPIRIT PLUS",
    tagline: "Everything Spirit. More of everything.",
    description: "The TARA EV Spirit Plus builds on the Spirit Air with an enhanced feature set, added comfort upgrades, and expanded capability. For drivers who want the sleek Spirit platform with extra convenience and refinement for daily use.",
    price: "Call for Pricing",
    seats: "2",
    range: "Call for Details",
    topSpeed: "Call for Details",
    driveType: "Rear-Wheel Drive",
    image: COMING_SOON,
    category: "Spirit",
    features: [
      "Enhanced Spirit Platform",
      "AC Electric Motor",
      "Lithium Battery",
      "Premium Upholstery",
      "LED Lighting Package",
      "Digital Instrument Display",
      "Added Comfort Features",
      "Zero Emissions",
    ],
    specs: [
      { label: "Motor", value: "AC Electric Motor" },
      { label: "Battery", value: "Lithium" },
      { label: "Seating", value: "2 Passengers" },
      { label: "Drive", value: "Rear-Wheel Drive" },
    ],
    tigoUrl: TIGO_URL,
  },
  {
    slug: "roadster-2",
    name: "ROADSTER 2",
    series: "ROADSTER 2",
    tagline: "Built for the road. Ready for anything.",
    description: "The TARA EV Roadster 2 is a sporty 2-passenger electric vehicle with a bold road-ready stance. Designed for drivers who want performance and style in a compact package, the Roadster 2 delivers an energetic ride for daily errands, neighborhood travel, and community cruising.",
    price: "Call for Pricing",
    seats: "2",
    range: "Call for Details",
    topSpeed: "Call for Details",
    driveType: "Rear-Wheel Drive",
    image: COMING_SOON,
    category: "Roadster",
    features: [
      "Sporty 2-Passenger Design",
      "AC Electric Motor",
      "Lithium Battery",
      "Bold Road-Ready Stance",
      "LED Lighting",
      "Digital Display",
      "Performance Suspension",
      "Zero Emissions",
    ],
    specs: [
      { label: "Motor", value: "AC Electric Motor" },
      { label: "Battery", value: "Lithium" },
      { label: "Seating", value: "2 Passengers" },
      { label: "Drive", value: "Rear-Wheel Drive" },
    ],
    tigoUrl: TIGO_URL,
  },
  {
    slug: "roadster-2-plus-2",
    name: "ROADSTER 2+2",
    series: "ROADSTER 2+2",
    tagline: "Road-ready performance. Room for the crew.",
    description: "The TARA EV Roadster 2+2 expands the Roadster platform to carry four passengers with its 2+2 seating configuration — two forward-facing and two rear-facing. The same bold road-ready character of the Roadster 2, with the added versatility to bring passengers along for the ride.",
    price: "Call for Pricing",
    seats: "4",
    range: "Call for Details",
    topSpeed: "Call for Details",
    driveType: "Rear-Wheel Drive",
    image: COMING_SOON,
    category: "Roadster",
    features: [
      "2+2 Seating (2 Forward + 2 Rear Facing)",
      "AC Electric Motor",
      "Lithium Battery",
      "Bold Road-Ready Stance",
      "LED Lighting",
      "Digital Display",
      "Performance Suspension",
      "Zero Emissions",
    ],
    specs: [
      { label: "Motor", value: "AC Electric Motor" },
      { label: "Battery", value: "Lithium" },
      { label: "Seating", value: "4 Passengers (2+2)" },
      { label: "Drive", value: "Rear-Wheel Drive" },
    ],
    tigoUrl: TIGO_URL,
  },
  {
    slug: "explorer-2-plus-2",
    name: "EXPLORER 2+2",
    series: "EXPLORER 2+2",
    tagline: "Go further. Explore more.",
    description: "The TARA EV Explorer 2+2 is built for adventurers who demand capability alongside comfort. With a rugged, go-anywhere attitude and 4-passenger seating in a 2+2 configuration, the Explorer is ready for trails, neighborhoods, courses, and everything in between.",
    price: "Call for Pricing",
    seats: "4",
    range: "Call for Details",
    topSpeed: "Call for Details",
    driveType: "Rear-Wheel Drive",
    image: COMING_SOON,
    category: "Explorer",
    features: [
      "2+2 Seating (2 Forward + 2 Rear Facing)",
      "AC Electric Motor",
      "Lithium Battery",
      "Rugged Explorer Design",
      "Enhanced Ground Clearance",
      "All-Terrain Capability",
      "LED Lighting",
      "Zero Emissions",
    ],
    specs: [
      { label: "Motor", value: "AC Electric Motor" },
      { label: "Battery", value: "Lithium" },
      { label: "Seating", value: "4 Passengers (2+2)" },
      { label: "Drive", value: "Rear-Wheel Drive" },
    ],
    tigoUrl: TIGO_URL,
  },
];

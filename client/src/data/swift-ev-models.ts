export interface SwiftEvModel {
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

const TIGO_URL_MACH4 = "https://tigongolfcarts.com/swift-ev/mach-4/";
const TIGO_URL_MACH6 = "https://tigongolfcarts.com/swift-ev/mach-6/";

export const swiftEvModels: SwiftEvModel[] = [
  {
    slug: "mach-4",
    name: "MACH 4",
    series: "MACH 4",
    tagline: "100% street legal. Made in the USA.",
    description: "The Swift EV Mach 4 is a fully street-legal 4-passenger electric golf cart built and manufactured in the USA. Its all-aluminum chassis delivers a lightweight yet exceptionally strong frame that resists corrosion and absorbs impact. Powered by a 5kW motor with 48V power, adjustable front-end suspension, and 23-inch all-terrain tires — the Mach 4 is engineered for real-world performance in any environment.",
    price: "Call for Pricing",
    seats: "4",
    range: "22 miles",
    topSpeed: "25 mph",
    driveType: "Rear-Wheel Drive",
    image: "/assets/swift-ev/mach-4.jpg",
    category: "Street Legal / LSV",
    features: [
      "100% Street Legal (LSV / NEV)",
      "Manufactured in the USA",
      "All-Aluminum Chassis",
      "5kW Electric Motor",
      "48V Power System",
      "Adjustable Front-End Suspension",
      "23-Inch All-Terrain Tires",
      "8-Year Battery & Vehicle Warranty",
    ],
    specs: [
      { label: "Top Speed", value: "25 mph" },
      { label: "Range", value: "22 miles avg." },
      { label: "Seating", value: "4 Passengers" },
      { label: "Motor", value: "5kW Electric Motor" },
      { label: "Battery", value: "48V Lead Acid" },
      { label: "Rim Size", value: "14 in" },
      { label: "Tire Size", value: "23 in" },
      { label: "Warranty", value: "8 Years" },
    ],
    tigoUrl: TIGO_URL_MACH4,
  },
  {
    slug: "mach-4e",
    name: "MACH 4E",
    series: "MACH 4E",
    tagline: "Mach 4 power. Eco Lithium efficiency.",
    description: "The Swift EV Mach 4E is the lithium-upgraded version of the Mach 4 — the same street-legal, USA-made, all-aluminum platform with an Eco Lithium battery for improved efficiency, longer battery lifespan, and faster charging. For drivers who want the Mach 4 experience with the benefits of modern lithium technology.",
    price: "Call for Pricing",
    seats: "4",
    range: "22+ miles",
    topSpeed: "25 mph",
    driveType: "Rear-Wheel Drive",
    image: "/assets/swift-ev/mach-4e.jpg",
    category: "Street Legal / LSV",
    features: [
      "100% Street Legal (LSV / NEV)",
      "Manufactured in the USA",
      "Eco Lithium Battery System",
      "Faster Charging vs. Lead Acid",
      "Extended Battery Lifespan",
      "All-Aluminum Chassis",
      "5kW Electric Motor",
      "8-Year Battery Warranty",
    ],
    specs: [
      { label: "Top Speed", value: "25 mph" },
      { label: "Range", value: "22+ miles" },
      { label: "Seating", value: "4 Passengers" },
      { label: "Motor", value: "5kW Electric Motor" },
      { label: "Battery", value: "48V Eco Lithium" },
      { label: "Rim Size", value: "14 in" },
      { label: "Tire Size", value: "23 in" },
      { label: "Warranty", value: "8 Years (Battery)" },
    ],
    tigoUrl: TIGO_URL_MACH4,
  },
  {
    slug: "mach-6",
    name: "MACH 6",
    series: "MACH 6",
    tagline: "100% street legal. 6-passenger ready.",
    description: "The Swift EV Mach 6 is a fully street-legal 6-passenger electric golf cart built and manufactured in the USA. Built on the same all-aluminum chassis as the Mach 4 with an extended wheelbase, the Mach 6 adds a 1500W inverter and spacious rear seating — giving families and groups the room they need without giving up any performance.",
    price: "Call for Pricing",
    seats: "6",
    range: "22 miles",
    topSpeed: "25 mph",
    driveType: "Rear-Wheel Drive",
    image: "/assets/swift-ev/mach-6.jpg",
    category: "Street Legal / LSV",
    features: [
      "100% Street Legal (LSV / NEV)",
      "Manufactured in the USA",
      "All-Aluminum Chassis",
      "5kW Electric Motor",
      "1500W Inverter",
      "Adjustable Front-End Suspension",
      "23-Inch All-Terrain Tires",
      "8-Year Battery & Vehicle Warranty",
    ],
    specs: [
      { label: "Top Speed", value: "25 mph" },
      { label: "Range", value: "22 miles avg." },
      { label: "Seating", value: "6 Passengers" },
      { label: "Motor", value: "5kW Electric Motor" },
      { label: "Battery", value: "48V Lead Acid" },
      { label: "Inverter", value: "1500W" },
      { label: "Rim Size", value: "14 in" },
      { label: "Warranty", value: "8 Years" },
    ],
    tigoUrl: TIGO_URL_MACH6,
  },
  {
    slug: "mach-6e",
    name: "MACH 6E",
    series: "MACH 6E",
    tagline: "Mach 6 power. Eco Lithium efficiency.",
    description: "The Swift EV Mach 6E is the lithium-upgraded version of the Mach 6 — the same street-legal, USA-made, all-aluminum 6-passenger platform with an Eco Lithium battery for improved efficiency, longer battery lifespan, and faster charging. The flagship of the Swift EV Mach lineup.",
    price: "Call for Pricing",
    seats: "6",
    range: "22+ miles",
    topSpeed: "25 mph",
    driveType: "Rear-Wheel Drive",
    image: "/assets/swift-ev/mach-6e.jpg",
    category: "Street Legal / LSV",
    features: [
      "100% Street Legal (LSV / NEV)",
      "Manufactured in the USA",
      "Eco Lithium Battery System",
      "Faster Charging vs. Lead Acid",
      "Extended Battery Lifespan",
      "All-Aluminum Chassis",
      "5kW Motor + 1500W Inverter",
      "8-Year Battery Warranty",
    ],
    specs: [
      { label: "Top Speed", value: "25 mph" },
      { label: "Range", value: "22+ miles" },
      { label: "Seating", value: "6 Passengers" },
      { label: "Motor", value: "5kW Electric Motor" },
      { label: "Battery", value: "48V Eco Lithium" },
      { label: "Inverter", value: "1500W" },
      { label: "Rim Size", value: "14 in" },
      { label: "Warranty", value: "8 Years (Battery)" },
    ],
    tigoUrl: TIGO_URL_MACH6,
  },
];

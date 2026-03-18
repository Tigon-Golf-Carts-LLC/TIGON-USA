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

const COMING_SOON = "https://tigongolfcarts.com/wp-content/uploads/2024/11/TIGON-GOLF-CARTS-IMAGES-COMING-SOON.jpg";
const TIGO_URL = "https://tigongolfcarts.com/";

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
    tigoUrl: TIGO_URL,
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
    tigoUrl: TIGO_URL,
  },
  {
    slug: "mach-6",
    name: "MACH 6",
    series: "MACH 6",
    tagline: "6-passenger power. Swift style.",
    description: "The Swift EV Mach 6 extends the Mach platform to accommodate 6 passengers without sacrificing performance or style. A spacious, powerful, and efficient electric vehicle perfect for families, communities, and group transportation.",
    price: "Call for Pricing",
    seats: "6",
    range: "40–50 miles",
    topSpeed: "25 mph",
    driveType: "Rear-Wheel Drive",
    image: COMING_SOON,
    category: "Mach / Electric",
    features: [
      "6-Passenger Extended Platform",
      "Spacious Rear Seating",
      "AC Electric Motor",
      "Lithium Ion Battery",
      "LED Lighting",
      "Digital Dashboard",
      "Smooth Ride Suspension",
      "Durable Frame Construction",
    ],
    specs: [
      { label: "Top Speed", value: "25 mph" },
      { label: "Range", value: "40–50 miles" },
      { label: "Seating", value: "6 Passengers" },
      { label: "Motor", value: "AC Electric Motor" },
      { label: "Battery", value: "Lithium Ion" },
      { label: "Charging", value: "8–10 hours" },
      { label: "Drive", value: "Rear-Wheel Drive" },
      { label: "Payload", value: "1,100 lbs" },
    ],
    tigoUrl: TIGO_URL,
  },
  {
    slug: "mach-6e",
    name: "MACH 6E",
    series: "MACH 6E",
    tagline: "The ultimate 6-seat Swift experience.",
    description: "The Swift EV Mach 6E is the flagship model — a 6-passenger electric vehicle with an enhanced long-range battery, premium comfort features, and the full Swift EV technology suite. The perfect vehicle for those who demand the very best.",
    price: "Call for Pricing",
    seats: "6",
    range: "50–65 miles",
    topSpeed: "25 mph",
    driveType: "Rear-Wheel Drive",
    image: COMING_SOON,
    category: "Mach / Electric",
    features: [
      "Flagship 6-Passenger Design",
      "Extended Range Battery",
      "Premium Luxury Interior",
      "Advanced Technology Suite",
      "Full LED Package",
      "Enhanced Suspension System",
      "Premium Audio System",
      "All-Weather Capability",
    ],
    specs: [
      { label: "Top Speed", value: "25 mph" },
      { label: "Range", value: "50–65 miles" },
      { label: "Seating", value: "6 Passengers" },
      { label: "Motor", value: "High-Performance AC Motor" },
      { label: "Battery", value: "Enhanced Lithium Ion" },
      { label: "Charging", value: "8–10 hours" },
      { label: "Drive", value: "Rear-Wheel Drive" },
      { label: "Payload", value: "1,100 lbs" },
    ],
    tigoUrl: TIGO_URL,
  },
];

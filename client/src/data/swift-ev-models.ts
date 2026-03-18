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
    tagline: "Swift performance. Pure electric.",
    description: "The Swift EV Mach 4 is a sleek 4-passenger electric golf cart built for speed, style, and everyday reliability. Engineered with a high-efficiency AC motor, premium lithium battery, and a modern chassis designed to turn heads wherever you ride.",
    price: "Call for Pricing",
    seats: "4",
    range: "40–50 miles",
    topSpeed: "25 mph",
    driveType: "Rear-Wheel Drive",
    image: COMING_SOON,
    category: "Mach / Electric",
    features: [
      "High-Efficiency AC Electric Motor",
      "Lithium Ion Battery",
      "4-Passenger Seating",
      "Digital Instrument Cluster",
      "LED Lighting Package",
      "Sport-Tuned Suspension",
      "Premium Upholstery",
      "Low Maintenance Design",
    ],
    specs: [
      { label: "Top Speed", value: "25 mph" },
      { label: "Range", value: "40–50 miles" },
      { label: "Seating", value: "4 Passengers" },
      { label: "Motor", value: "AC Electric Motor" },
      { label: "Battery", value: "Lithium Ion" },
      { label: "Charging", value: "6–8 hours" },
      { label: "Drive", value: "Rear-Wheel Drive" },
      { label: "Payload", value: "900 lbs" },
    ],
    tigoUrl: TIGO_URL,
  },
  {
    slug: "mach-4e",
    name: "MACH 4E",
    series: "MACH 4E",
    tagline: "Extended range. Enhanced capability.",
    description: "The Swift EV Mach 4E builds on the Mach 4 platform with an enhanced battery system for greater range and advanced features. Ideal for drivers who want more miles, more comfort, and more technology in a compact 4-passenger package.",
    price: "Call for Pricing",
    seats: "4",
    range: "50–65 miles",
    topSpeed: "25 mph",
    driveType: "Rear-Wheel Drive",
    image: COMING_SOON,
    category: "Mach / Electric",
    features: [
      "Extended Range Battery System",
      "High-Performance Lithium Ion",
      "4-Passenger Premium Seating",
      "Advanced Digital Display",
      "Full LED Package",
      "Enhanced Suspension",
      "Upgraded Audio System",
      "All-Weather Protection",
    ],
    specs: [
      { label: "Top Speed", value: "25 mph" },
      { label: "Range", value: "50–65 miles" },
      { label: "Seating", value: "4 Passengers" },
      { label: "Motor", value: "High-Performance AC Motor" },
      { label: "Battery", value: "Enhanced Lithium Ion" },
      { label: "Charging", value: "6–8 hours" },
      { label: "Drive", value: "Rear-Wheel Drive" },
      { label: "Payload", value: "900 lbs" },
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

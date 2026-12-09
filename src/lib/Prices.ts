import type { Package, PriceItem } from "@/types/prices";

export const Artworksplans = [
  {
    title: "ArtworkPrice.plans.plan1.title",
    description: "ArtworkPrice.plans.plan1.description",
    price: "500 L.E.",
    features: [
      "ArtworkPrice.plans.plan1.features.1",
      "ArtworkPrice.plans.plan1.features.2",
      "ArtworkPrice.plans.plan1.features.3",
    ],
    noteColor: "bg-neutral-950",
  },
  {
    title: "ArtworkPrice.plans.plan2.title",
    description: "ArtworkPrice.plans.plan2.description",
    price: "4000 L.E.",
    features: [
      "ArtworkPrice.plans.plan2.features.1",
      "ArtworkPrice.plans.plan2.features.2",
      "ArtworkPrice.plans.plan2.features.3",
    ],
    noteColor: "bg-dark",
  },
];

export const socialPrices: PriceItem[] = [
  { name: "Standard Post", min: 350, max: 500 },
  { name: "Creative Post", min: 500, max: 800 },
  { name: "Advanced Composite", min: 800, max: 1200 },
  { name: "Story Design", min: 250, max: 350 },
  { name: "Carousel (up to 5 slides)", min: 900, max: 1500 },
  { name: "YouTube Thumbnail", min: 350, max: 600 },
  { name: "Facebook Cover", min: 400, max: 700 },
];

export const socialPackages: Package[] = [
  { name: "Starter", price: 1600, features: ["4 Social Media Posts"] },
  { name: "Basic", price: 3000, features: ["8 Social Media Posts"] },
  {
    name: "Growth",
    price: 4200,
    features: ["12 Social Media Posts"],
    popular: true,
  },
  { name: "Professional", price: 5600, features: ["16 Social Media Posts"] },
  { name: "Business", price: 6800, features: ["20 Social Media Posts"] },
];

export const brandingPrices: PriceItem[] = [
  { name: "Basic Logo Design", min: 3500, max: 5000 },
  { name: "Professional Logo Design", min: 5000, max: 8000 },
  { name: "Mini Brand Identity", min: 7000, max: 10000 },
  { name: "Complete Brand Identity", min: 12000, max: 20000 },
  { name: "Premium Brand Identity", min: 20000, max: 35000 },
  { name: "Brand Guidelines", min: 3000, max: 6000 },
  { name: "Brand Refresh", min: 5000, max: 10000 },
];

export const brandingPackages: Package[] = [
  {
    name: "Logo Design",
    price: 4000,
    features: [
      "Initial visual research",
      "Two logo concepts",
      "Selected concept development",
      "Color and monochrome variations",
      "PNG, JPG, SVG, PDF",
      "Two revision rounds",
    ],
  },
  {
    name: "Mini Identity",
    price: 8000,
    features: [
      "Logo and variations",
      "Color palette",
      "Typography system",
      "Supporting visual elements",
      "Business card",
      "Social media profile kit",
      "Mini brand guide",
    ],
  },
  {
    name: "Complete Identity",
    price: 15000,
    popular: true,
    features: [
      "Creative direction and visual research",
      "Complete logo system",
      "Color and typography system",
      "Brand patterns and visual elements",
      "Stationery design",
      "Social media templates",
      "Brand guidelines PDF",
      "Up to five brand applications",
    ],
  },
  {
    name: "Premium Identity",
    price: 25000,
    description: "Starting from",
    features: [
      "Brand strategy and creative direction",
      "Comprehensive visual identity",
      "Print and digital applications",
      "Packaging or advertising applications",
      "Extended brand guidelines",
      "Professional brand presentation",
    ],
  },
];

export const astroPrices: PriceItem[] = [
  { name: "Landing Page", min: 8000, max: 12000 },
  { name: "Personal Portfolio", min: 10000, max: 16000 },
  { name: "Business Website (up to 5 pages)", min: 15000, max: 22000 },
  { name: "Corporate Website", min: 22000, max: 35000 },
  { name: "Blog / Content Website", min: 18000, max: 30000 },
  { name: "Advanced Content Platform", min: 30000, max: 50000 },
];

export const nextPrices: PriceItem[] = [
  { name: "Landing Page", min: 10000, max: 15000 },
  { name: "Personal Portfolio", min: 12000, max: 20000 },
  { name: "Business Website", min: 18000, max: 30000 },
  { name: "Corporate Website", min: 30000, max: 50000 },
  { name: "CMS / Blog Website", min: 25000, max: 45000 },
  { name: "Authentication System", min: 35000, max: 60000 },
  { name: "Custom Dashboard", min: 40000, max: 80000 },
  { name: "Full Web Application", min: 60000 },
];

export const additionalServices: PriceItem[] = [
  { name: "Additional Website Page", min: 1000, max: 2000 },
  { name: "Additional Language", min: 3000, max: 6000 },
  { name: "CMS Integration", min: 3000, max: 8000 },
  { name: "Google Analytics & Search Console", min: 1000, max: 2000 },
  { name: "Advanced SEO Setup", min: 3000, max: 6000 },
  { name: "Google OAuth Authentication", min: 3000, max: 6000 },
  { name: "Database Integration", min: 3000, max: 8000 },
  { name: "Payment Gateway Integration", min: 4000, max: 8000 },
  { name: "Website Maintenance", min: 1500, max: 4000, unit: "/month" },
];

export const businessPackages: Package[] = [
  {
    name: "Startup Launch",
    price: 25000,
    features: [
      "Mini Brand Identity",
      "8 Social Media Designs",
      "Astro Business Website",
      "Up to 5 pages",
      "Responsive Design",
    ],
  },
  {
    name: "Business Growth",
    price: 40000,
    popular: true,
    features: [
      "Complete Brand Identity",
      "12 Social Media Designs",
      "Corporate Website using Astro or Next.js",
      "Up to 5 pages",
      "Basic SEO",
    ],
  },
  {
    name: "Digital Brand Experience",
    price: 60000,
    description: "Starting from",
    features: [
      "Premium Brand Identity",
      "Social Media Design Kit",
      "Custom Next.js Website",
      "CMS Integration",
      "Advanced UI/UX",
      "SEO and Performance Optimization",
    ],
  },
];

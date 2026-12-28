export const BRAND = {
  name: "by_rukayyah",
  tagline: "Bespoke Fashion & Tailoring",
  city: "Kano State, Nigeria",
  phoneDisplay: "08161519685",
  phoneInternational: "2348161519685",
  email: "rukayyas475@gmail.com",
  whatsappBase: "https://wa.me/2348161519685",
  defaultWhatsAppGreeting:
    "Assalamu alaikum by_rukayyah, I would love to inquire about your bespoke designs and tailoring services.",
  instagramHandle: "@by_rukayyah",
  instagramUrl: "https://instagram.com/by_rukayyah",
  tiktokUrl: "https://tiktok.com/@by_rukayyah",
  hours: "Monday – Saturday, 9:00 AM – 6:30 PM WAT",
};

/**
 * Generates a pre-filled WhatsApp click-to-chat URL.
 */
export function buildWhatsAppUrl(message: string): string {
  return `${BRAND.whatsappBase}?text=${encodeURIComponent(message)}`;
}

/**
 * Formats Nigerian Naira amounts neatly (e.g., 10000 -> "₦10,000").
 */
export function formatNaira(amount: number): string {
  return `₦${amount.toLocaleString("en-NG")}`;
}

export type FilterCategoryId =
  | "all"
  | "women"
  | "kids"
  | "abayas"
  | "t-bubu"
  | "atamfa"
  | "lace"
  | "veils-turbans"
  | "shoes";

export interface CategoryFilter {
  id: FilterCategoryId;
  label: string;
}

/**
 * Filter tabs displayed on the /collection page.
 */
export const COLLECTION_FILTERS: CategoryFilter[] = [
  { id: "all", label: "All" },
  { id: "women", label: "Women" },
  { id: "kids", label: "Kids" },
  { id: "abayas", label: "Abayas" },
  { id: "t-bubu", label: "T-Bubu" },
  { id: "atamfa", label: "Atamfa" },
  { id: "lace", label: "Lace" },
  { id: "veils-turbans", label: "Veils & Turbans" },
  { id: "shoes", label: "Shoes" },
];

export interface FeaturedCategory {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  image: string;
  objectPosition?: string;
}

/**
 * Featured categories displayed on the Home page grid.
 * Uses product photography under /public/images/products/.
 */
export const FEATURED_CATEGORIES: FeaturedCategory[] = [
  {
    id: "atamfa",
    title: "Atamfa",
    subtitle: "Refined heritage prints",
    href: "/collection?category=atamfa",
    image: "/images/products/IMG-20261224-WA9696.jpg",
    objectPosition: "object-top",
  },
  {
    id: "abayas",
    title: "Abayas",
    subtitle: "Fluid modest silhouettes",
    href: "/collection?category=abayas",
    image: "/images/products/IMG-20261224-WA7776.jpg",
    objectPosition: "object-[center_30%]",
  },
  {
    id: "atamfa-lace",
    title: "Lace & Kaftans",
    subtitle: "Scalloped lace tailoring",
    href: "/collection?category=lace",
    image: "/images/products/1782079280458_1.png",
    objectPosition: "object-top",
  },
  {
    id: "kids-wears",
    title: "Kids Wears",
    subtitle: "Festive heirloom tailoring",
    href: "/collection?category=kids",
    image: "/images/products/IMG-20261224-WA5876.jpg",
    objectPosition: "object-top",
  },
];

export interface CatalogItem {
  id: string;
  name: string;
  categoryLabel: string;
  audience: "women" | "kids";
  filters: FilterCategoryId[];
  fabric: string;
  beadworkNotes: string;
  startingPrice: number;
  priceDisplay: string;
  turnaround: string;
  sizes: string;
  image: string;
  objectPosition?: string;
  tag?: string;
  description: string;
}

/**
 * Centralized catalog data for by_rukayyah.
 * Product photos live under /public/images/products/.
 * NOTE: startingPrice and priceDisplay values below are placeholder NGN prices you can edit anytime.
 */
export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "navy-lace-abaya",
    name: "Navy Lace Abaya",
    categoryLabel: "Abaya",
    audience: "women",
    filters: ["women", "abayas"],
    fabric: "Fluid Navy Satin Crepe & Matching Veil",
    beadworkNotes:
      "Delicate tonal navy floral lace cuffs finishing wide modest sleeves with soft scalloped edging",
    startingPrice: 28000, // Placeholder NGN price — edit as needed
    priceDisplay: "From ₦28,000",
    turnaround: "7–10 days",
    sizes: "Custom length & sleeve width (S–XXL / Bespoke)",
    image: "/images/products/IMG-20261224-WA7776.jpg",
    objectPosition: "object-[center_30%]",
    tag: "New Arrival",
    description:
      "A serene deep-navy modest abaya crafted with generous fluid drape and scalloped floral lace cuff detailing. Comes styled with a matching dark navy wrap veil for effortless everyday or occasion poise.",
  },
  {
    id: "pattern-style-kaftan",
    name: "Pattern Style Kaftan",
    categoryLabel: "Atamfa & Lace",
    audience: "women",
    filters: ["women", "atamfa", "lace"],
    fabric: "Teal & Black Floral Atamfa with Scalloped Appliqué",
    beadworkNotes:
      "Bold floral neckline appliqué echoing the print motif, finished with a tailored side-tie waist belt",
    startingPrice: 22000, // Placeholder NGN price — edit as needed
    priceDisplay: "From ₦22,000",
    turnaround: "5–8 days",
    sizes: "Custom tailored to your measurements (UK 6–24)",
    image: "/images/products/IMG-20261224-WA9696.jpg",
    objectPosition: "object-top",
    description:
      "A sleek long-sleeved Atamfa kaftan in aqua-teal and black botanical wax print. Features a sculpted scalloped floral neckline and subtle waist tie for refined daytime elegance.",
  },
  {
    id: "rosebelle-charm-baby-dress-blush",
    name: "Rosebelle Charm Baby Dress (Blush Pink)",
    categoryLabel: "Kids",
    audience: "kids",
    filters: ["kids"],
    fabric: "Soft Blush-Pink Tulle & Satin Lining",
    beadworkNotes:
      "Hand-crafted blush and dusty-rose satin rosette neckline with double-ruffled tulle hem and matching headband",
    startingPrice: 15000, // Placeholder NGN price — edit as needed
    priceDisplay: "From ₦15,000",
    turnaround: "5–7 days",
    sizes: "Ages 6 months–10 years (custom fitted to height)",
    image: "/images/products/IMG-20261224-WA5876.jpg",
    objectPosition: "object-top",
    tag: "Kids Favorite",
    description:
      "A dreamy blush-pink and mauve baby tulle dress crowned with hand-rolled satin roses across the neckline. Finished with plush layered hem ruffles and a coordinating rosette headband.",
  },
  {
    id: "rainbow-blossom-tutu",
    name: "Rainbow Blossom Tutu",
    categoryLabel: "Kids",
    audience: "kids",
    filters: ["kids"],
    fabric: "Pastel Rainbow Tulle & Blush Satin Bodice",
    beadworkNotes:
      "Blush satin front bow with heart-shaped jewel clasp and sparkling crystal waist trim",
    startingPrice: 15000, // Placeholder NGN price — edit as needed
    priceDisplay: "From ₦15,000",
    turnaround: "5–7 days",
    sizes: "Ages 1–10 years (custom fitted to height)",
    image: "/images/products/IMG-20261224-WA4879.jpg",
    objectPosition: "object-top",
    description:
      "A joyful festive tutu dress featuring vertical ribbons of soft rainbow tulle, sheer striped shoulder straps, a blush satin bow bodice, and shimmering rhinestone waist detailing.",
  },
  {
    id: "half-gown-with-straight-skirt",
    name: "Half Gown with Straight Skirt",
    categoryLabel: "Atamfa & Lace",
    audience: "women",
    filters: ["women", "atamfa", "lace"],
    fabric: "Crimson & Ivory Atamfa with Black Cord Lace Overlay",
    beadworkNotes:
      "Contrasting black floral lace bodice appliqué paired with beaded circular shoulder medallions",
    startingPrice: 25000, // Placeholder NGN price — edit as needed
    priceDisplay: "From ₦25,000",
    turnaround: "7–10 days",
    sizes: "Custom tailored two-piece (UK 6–24)",
    image: "/images/products/IMG-20261224-WA1507.jpg",
    objectPosition: "object-top",
    description:
      "A polished two-piece ensemble combining a structured elbow-sleeve half gown accented with intricate black lace and beaded shoulder motifs over a clean-cut straight Atamfa skirt.",
  },
  {
    id: "princess-atamfa-gown",
    name: "Princess Atamfa Gown",
    categoryLabel: "Kids",
    audience: "kids",
    filters: ["kids", "atamfa"],
    fabric: "Charcoal, Gold & Teal Atamfa with Cotton Lining",
    beadworkNotes:
      "Aqua-teal and antique-gold floral guipure lace chest panel framing structured puff sleeves",
    startingPrice: 15000, // Placeholder NGN price — edit as needed
    priceDisplay: "From ₦15,000",
    turnaround: "5–7 days",
    sizes: "Ages 2–14 years (custom fitted to height)",
    image: "/images/products/Screenshot_20260729-183933_1.jpg",
    objectPosition: "object-[center_35%]",
    tag: "Eid & Ceremonies",
    description:
      "A regal flared Atamfa gown tailored for little girls with statement puffed sleeves, gathered waist volume, and a contrasting teal-and-gold lace bodice insert.",
  },
  {
    id: "kids-lace-bubu-straight-skirt",
    name: "Kids Lace Bubu with Straight Skirt",
    categoryLabel: "Kids",
    audience: "kids",
    filters: ["kids", "lace", "t-bubu"],
    fabric: "Burgundy Embroidered Lace & Soft Breathable Lining",
    beadworkNotes:
      "Gold scalloped floral lace trim across the neckline, sleeve cuffs, top hem, and skirt border",
    startingPrice: 18000, // Placeholder NGN price — edit as needed
    priceDisplay: "From ₦18,000",
    turnaround: "7–10 days",
    sizes: "Ages 2–14 years (custom fitted to height)",
    image: "/images/products/Screenshot_20260729-184741.jpg",
    objectPosition: "object-center",
    description:
      "An heirloom-worthy burgundy and gold lace set crafted for weddings, Sallah, and special family occasions. Lined softly inside for comfortable all-day wear.",
  },
  {
    id: "rosebelle-charm-baby-dress-navy",
    name: "Rosebelle Charm Baby Dress (Navy & Burgundy)",
    categoryLabel: "Kids",
    audience: "kids",
    filters: ["kids"],
    fabric: "Deep Navy Tulle & Burgundy Satin Ruffle Trim",
    beadworkNotes:
      "Alternating navy and burgundy satin rosette neckline with tiered ruffled hem and matching rose headband",
    startingPrice: 15000, // Placeholder NGN price — edit as needed
    priceDisplay: "From ₦15,000",
    turnaround: "5–7 days",
    sizes: "Ages 6 months–10 years (custom fitted to height)",
    image: "/images/products/1773894635158_1.png",
    objectPosition: "object-center",
    description:
      "A rich navy-and-burgundy edition of our signature Rosebelle Charm Baby Dress. Crafted with fluffy pleated tulle, hand-rolled satin roses, double burgundy hem ruffles, and a matching scrunchie headband.",
  },
  {
    id: "comfy-gown",
    name: "Comfy Gown",
    categoryLabel: "Abaya",
    audience: "women",
    filters: ["women", "abayas"],
    fabric: "Soft Blush Floral Chiffon-Crepe (Lined)",
    beadworkNotes:
      "Clean minimalist finishing with softly gathered elastic waist and wrist cuffs for easy movement",
    startingPrice: 25000, // Placeholder NGN price — edit as needed
    priceDisplay: "From ₦25,000",
    turnaround: "5–7 days",
    sizes: "Custom length & bodice sizing (S–XXL / Bespoke)",
    image: "/images/products/1785392268726_1.png",
    objectPosition: "object-top",
    description:
      "A breezy, modest full-length floral maxi gown designed for effortless everyday elegance. Gently cinched at the waist with elastic cuffs so it drapes comfortably all day.",
  },
  {
    id: "stone-lace-kaftan",
    name: "Stone Lace Kaftan",
    categoryLabel: "Atamfa & Lace",
    audience: "women",
    filters: ["women", "atamfa", "lace"],
    fabric: "Mauve-Pink Textured Silk-Blend & Gold Guipure Lace",
    beadworkNotes:
      "Full front panel of scalloped gold-and-berry floral lace, bead-studded motif scatter, and flared lace-trimmed sleeves",
    startingPrice: 35000, // Placeholder NGN price — edit as needed
    priceDisplay: "From ₦35,000",
    turnaround: "10–14 days",
    sizes: "Custom tailored to your measurements (UK 6–24)",
    image: "/images/products/1782079280458_1.png",
    objectPosition: "object-top",
    tag: "Signature Piece",
    description:
      "A graceful mauve-pink tailored kaftan adorned with a luminous center lace placket, botanical berry embroidery, and delicate scalloped butterfly sleeves—crafted for weddings and refined celebrations.",
  },
  {
    id: "rainbow-blossom-tutu-studio",
    name: "Rainbow Blossom Tutu (Studio Edition)",
    categoryLabel: "Kids",
    audience: "kids",
    filters: ["kids"],
    fabric: "Pastel Rainbow Tulle & Pink Satin Bodice",
    beadworkNotes:
      "Oversized blush satin bow accented with a sparkling heart buckle and rhinestone waistband",
    startingPrice: 15000, // Placeholder NGN price — edit as needed
    priceDisplay: "From ₦15,000",
    turnaround: "5–7 days",
    sizes: "Ages 1–10 years (custom fitted to height)",
    image: "/images/products/1773895270771.png",
    objectPosition: "object-center",
    description:
      "Our studio showcase of the Rainbow Blossom Tutu—crafted with airy multi-pastel tulle panels, rainbow-trimmed shoulder straps, and a sweet jeweled satin bow.",
  },
];

export interface LookbookItem {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  href: string;
  objectPosition?: string;
}

export const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: "lb-1",
    title: "Navy Lace Abaya",
    subtitle: "Fluid Satin Crepe & Lace Cuffs",
    image: "/images/products/IMG-20261224-WA7776.jpg",
    href: "/collection?category=abayas",
    objectPosition: "object-[center_30%]",
  },
  {
    id: "lb-2",
    title: "Stone Lace Kaftan",
    subtitle: "Scalloped Gold & Berry Lace",
    image: "/images/products/1782079280458_1.png",
    href: "/collection?category=lace",
    objectPosition: "object-top",
  },
  {
    id: "lb-3",
    title: "Pattern Style Kaftan",
    subtitle: "Teal & Black Floral Atamfa",
    image: "/images/products/IMG-20261224-WA9696.jpg",
    href: "/collection?category=atamfa",
    objectPosition: "object-top",
  },
  {
    id: "lb-4",
    title: "Half Gown with Straight Skirt",
    subtitle: "Crimson Atamfa & Black Lace",
    image: "/images/products/IMG-20261224-WA1507.jpg",
    href: "/collection?category=atamfa",
    objectPosition: "object-top",
  },
  {
    id: "lb-5",
    title: "Comfy Gown",
    subtitle: "Blush Floral Modest Maxi",
    image: "/images/products/1785392268726_1.png",
    href: "/collection?category=abayas",
    objectPosition: "object-top",
  },
  {
    id: "lb-6",
    title: "Rosebelle Charm Baby Dress",
    subtitle: "Navy & Burgundy Satin Roses",
    image: "/images/products/1773894635158_1.png",
    href: "/collection?category=kids",
    objectPosition: "object-center",
  },
  {
    id: "lb-7",
    title: "Rainbow Blossom Tutu",
    subtitle: "Pastel Tulle & Jeweled Bow",
    image: "/images/products/1773895270771.png",
    href: "/collection?category=kids",
    objectPosition: "object-center",
  },
];

export interface Testimonial {
  id: string;
  quote: string;
  name: string;
  location: string;
  garment: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-1",
    quote:
      "My beaded T-Bubu arrived in Abuja even more breathtaking than our fitting notes. The hand-beading catches the light softly without feeling heavy, and the neckline fit was perfection.",
    name: "Aisha Bello",
    location: "Abuja",
    garment: "Custom Beaded T-Bubu",
  },
  {
    id: "t-2",
    quote:
      "by_rukayyah tailored my entire Nikah wardrobe—from the champagne cord lace down to the matching veil and mules. Every stitch shows genuine patience and care.",
    name: "Hauwa Sanusi",
    location: "Nassarawa, Kano",
    garment: "Lace Gown & Bridal Set",
  },
  {
    id: "t-3",
    quote:
      "I ordered matching Eid pieces for myself and my two daughters. The cotton lining inside the kids’ bubu kept them comfortable all day, and everyone kept asking where we sewed them.",
    name: "Mariam Abdullahi",
    location: "Kaduna",
    garment: "Atamfa & Kids Festive Bubu",
  },
];

export interface BespokeStep {
  number: string;
  title: string;
  duration: string;
  description: string;
}

export const BESPOKE_STEPS: BespokeStep[] = [
  {
    number: "01",
    title: "Consultation",
    duration: "Day 1",
    description:
      "Share your occasion, silhouette inspiration, modest coverage preferences, and timeline via WhatsApp or in our Kano studio.",
  },
  {
    number: "02",
    title: "Fabric & Design",
    duration: "Days 2–3",
    description:
      "We curate silk, crepe, Atamfa, or cord lace options and sketch your custom beadwork placement, sleeve drape, and veil pairing.",
  },
  {
    number: "03",
    title: "Measurement",
    duration: "Days 3–4",
    description:
      "Visit us in Kano for exact studio measurements, or follow our guided remote measurement chart with real-time WhatsApp verification.",
  },
  {
    number: "04",
    title: "Fitting & Finishing",
    duration: "Days 7–12",
    description:
      "Your garment is basted, fitted for seamless drape, refined to precision, and finished with hand-sewn pearl and crystal beadwork.",
  },
  {
    number: "05",
    title: "Delivery",
    duration: "Final Day",
    description:
      "Steamed, pressed, and wrapped in signature protective packaging for studio pickup in Kano or tracked nationwide & international dispatch.",
  },
];

export const BESPOKE_GARMENT_CATEGORIES = [
  "Beaded T-Bubu Gown",
  "Abaya",
  "Atamfa",
  "Lace Gown",
  "Veil & Turban Set",
  "Embellished Shoes",
  "Kids Festive Wear",
  "Bridal / Complete Wardrobe",
];

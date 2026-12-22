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
 * Replace any image file under /public/images/ to update photography.
 */
export const FEATURED_CATEGORIES: FeaturedCategory[] = [
  {
    id: "atamfa",
    title: "Atamfa",
    subtitle: "Refined heritage prints",
    href: "/collection?category=atamfa",
    image: "/images/atamfa.jpg",
    objectPosition: "object-top",
  },
  {
    id: "abayas",
    title: "Abayas",
    subtitle: "Fluid modest silhouettes",
    href: "/collection?category=abayas",
    image: "/images/abaya.jpg",
    objectPosition: "object-top",
  },
  {
    id: "beaded-t-bubu",
    title: "Beaded T-Bubu Gown",
    subtitle: "Hand-embellished kaftans",
    href: "/collection?category=t-bubu",
    image: "/images/tbubu.jpg",
    objectPosition: "object-top",
  },
  {
    id: "veils",
    title: "Veils",
    subtitle: "Silk-chiffon & pearl edging",
    href: "/collection?category=veils-turbans",
    image: "/images/veils.jpg",
    objectPosition: "object-top",
  },
  {
    id: "shoes",
    title: "Shoes",
    subtitle: "Artisanal embellished mules",
    href: "/collection?category=shoes",
    image: "/images/shoes.jpg",
    objectPosition: "object-center",
  },
  {
    id: "turbans",
    title: "Turbans",
    subtitle: "Sculpted silk headpieces",
    href: "/collection?category=veils-turbans",
    image: "/images/turban.jpg",
    objectPosition: "object-top",
  },
  {
    id: "kids-wears",
    title: "Kids Wears",
    subtitle: "Festive heirloom tailoring",
    href: "/collection?category=kids",
    image: "/images/kids.jpg",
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
 * To add or update garments, simply edit this array and place new photos inside /public/images/.
 */
export const CATALOG_ITEMS: CatalogItem[] = [
  {
    id: "aurelia-beaded-tbubu",
    name: "Zainab Pearl T-Bubu Gown",
    categoryLabel: "Beaded T-Bubu",
    audience: "women",
    filters: ["women", "t-bubu"],
    fabric: "Champagne-Ivory Silk Satin",
    beadworkNotes:
      "Hand-sewn glass seed beads, freshwater-style pearls & subtle champagne crystals cascading from neckline to sleeve",
    startingPrice: 38000,
    priceDisplay: "From ₦38,000",
    turnaround: "10–14 days",
    sizes: "Custom tailored to your measurements (UK 6–24)",
    image: "/images/tbubu.jpg",
    objectPosition: "object-top",
    tag: "Signature Piece",
    description:
      "A regal full-length T-Bubu kaftan crafted to move effortlessly from Nikah receptions to festive Sallah gatherings. Cut with generous architectural drape and finished inside with French seams for lasting comfort.",
  },
  {
    id: "noor-sand-abaya",
    name: "Amina Sand-Taupe Abaya",
    categoryLabel: "Abaya",
    audience: "women",
    filters: ["women", "abayas"],
    fabric: "Fluid Sand-Taupe Silk Crepe (with ivory slip)",
    beadworkNotes:
      "Tonal antique-gold micro-beading and vine embroidery along the open front lapel and flared bell cuffs",
    startingPrice: 28000,
    priceDisplay: "From ₦28,000",
    turnaround: "7–10 days",
    sizes: "Custom length & sleeve width (S–XXL / Bespoke)",
    image: "/images/abaya.jpg",
    objectPosition: "object-top",
    tag: "Bestseller",
    description:
      "Designed for quiet everyday elegance and special occasions alike. This open-front abaya pairs a breathable silk-crepe outer robe with a matching ivory inner dress and draped chiffon veil.",
  },
  {
    id: "kano-heritage-atamfa",
    name: "Hafsa Tailored Atamfa Gown",
    categoryLabel: "Atamfa",
    audience: "women",
    filters: ["women", "atamfa"],
    fabric: "Premium Earth-Tone Wax Print (Atamfa)",
    beadworkNotes:
      "Minimalist precision tailoring with optional discreet champagne pearl cuff buttons and matching headwrap",
    startingPrice: 18000,
    priceDisplay: "From ₦18,000",
    turnaround: "5–7 days",
    sizes: "Bespoke fitted bodice & custom hem length",
    image: "/images/atamfa.jpg",
    objectPosition: "object-top",
    description:
      "A refined take on Northern Nigerian heritage dressing. Expertly pattern-matched down the seams for an unbroken geometric silhouette, with structured long sleeves and a graceful A-line skirt.",
  },
  {
    id: "safiyya-cord-lace",
    name: "Safiyya Champagne Cord Lace",
    categoryLabel: "Lace",
    audience: "women",
    filters: ["women", "lace"],
    fabric: "French Cord Lace & Silk Lining",
    beadworkNotes:
      "Raised floral cord lace embellished selectively with champagne-gold tonal sequins and hand-tacked neckline pearls",
    startingPrice: 45000,
    priceDisplay: "From ₦45,000",
    turnaround: "12–16 days",
    sizes: "Made-to-measure with one complimentary fitting",
    image: "/images/lace.jpg",
    objectPosition: "object-top",
    tag: "Bridal & Occasion",
    description:
      "Tailored for weddings, Walima evenings, and milestone celebrations. Softly contoured through the bodice with full opaque silk lining and delicate sheer lace sleeve finishing.",
  },
  {
    id: "maryam-silk-turban",
    name: "Maryam Pleated Silk Turban",
    categoryLabel: "Turban",
    audience: "women",
    filters: ["women", "veils-turbans"],
    fabric: "Soft Champagne-Taupe Duchess Silk",
    beadworkNotes:
      "Removable hand-beaded gold botanical leaf and pearl side applique secured with invisible stitching",
    startingPrice: 10000,
    priceDisplay: "From ₦10,000",
    turnaround: "2–4 days",
    sizes: "Custom head circumference with comfort stretch band",
    image: "/images/turban.jpg",
    objectPosition: "object-top",
    tag: "Starting at ₦10k",
    description:
      "Pre-sculpted for effortless poise in under thirty seconds. Lined with smooth breathable satin to protect hair while maintaining crisp architectural pleats all evening.",
  },
  {
    id: "halima-chiffon-veil",
    name: "Halima Pearl-Edged Veil",
    categoryLabel: "Veil",
    audience: "women",
    filters: ["women", "veils-turbans"],
    fabric: "Korean Silk-Chiffon / Soft Georgette",
    beadworkNotes:
      "Fine hand-stitched ivory micro-pearls along the border for a soft, luminous drape",
    startingPrice: 10000,
    priceDisplay: "From ₦10,000",
    turnaround: "2–3 days",
    sizes: "Standard (70cm × 200cm) or Extra-Long bridal drape",
    image: "/images/veils.jpg",
    objectPosition: "object-top",
    tag: "Starting at ₦10k",
    description:
      "Lightweight, non-slip chiffon crafted in harmonious warm neutrals—ivory, champagne, sand, and stone—to pair seamlessly with your by_rukayyah abaya, lace, or T-Bubu gown.",
  },
  {
    id: "rania-embellished-mules",
    name: "Rania Beaded Satin Mules",
    categoryLabel: "Shoes",
    audience: "women",
    filters: ["women", "shoes"],
    fabric: "Warm Ivory Bridal Satin & Leather Sole",
    beadworkNotes:
      "Intricate gold metallic thread and ivory pearl botanical vine beading hand-finished across the vamp",
    startingPrice: 22000,
    priceDisplay: "From ₦22,000",
    turnaround: "5–8 days",
    sizes: "EU 36–43 (low kitten heel or flat option available)",
    image: "/images/shoes.jpg",
    objectPosition: "object-center",
    description:
      "Artisanal pointed-toe low-heeled mules crafted to complement modest eveningwear without sacrificing comfort through long wedding celebrations.",
  },
  {
    id: "sadiya-kids-festive-bubu",
    name: "Sadiya Kids Festive Bubu",
    categoryLabel: "Kids Wear",
    audience: "kids",
    filters: ["kids", "t-bubu"],
    fabric: "Lined Ivory Organza & Soft Cotton Voile",
    beadworkNotes:
      "Delicate champagne-gold thread embroidery and scalloped sleeve trims designed for gentle movement",
    startingPrice: 15000,
    priceDisplay: "From ₦15,000",
    turnaround: "5–7 days",
    sizes: "Ages 2–14 years (custom fitted to height)",
    image: "/images/kids.jpg",
    objectPosition: "object-top",
    tag: "Eid & Ceremonies",
    description:
      "Heirloom-quality modest festive dress for little girls, lined in breathable soft cotton voile so it feels as lovely as it looks. Includes a matching mini veil headband.",
  },
  {
    id: "fatima-ivory-beadwork-bubu",
    name: "Fatima Bridal Neckline T-Bubu",
    categoryLabel: "Beaded T-Bubu",
    audience: "women",
    filters: ["women", "t-bubu"],
    fabric: "Heavy Duchess Satin (Ivory / Nude)",
    beadworkNotes:
      "Full couture chest panel of layered ivory pearls, bugle beads & hand-cut crystals tailored to order",
    startingPrice: 48000,
    priceDisplay: "From ₦48,000",
    turnaround: "14–21 days",
    sizes: "Bespoke made-to-measure",
    image: "/images/beadwork-detail.jpg",
    objectPosition: "object-center",
    tag: "Atelier Couture",
    description:
      "An elevated bridal-tier interpretation of our signature T-Bubu. Every cluster of pearls is positioned individually on the finished bodice to frame the neckline with luminous balance.",
  },
  {
    id: "asama-atamfa-two-piece",
    name: "Asma Structured Atamfa Set",
    categoryLabel: "Atamfa",
    audience: "women",
    filters: ["women", "atamfa"],
    fabric: "Super-Wax Atamfa with Cotton Lining",
    beadworkNotes:
      "Clean couture topstitching, concealed side pockets, and subtle hand-covered cuff buttons",
    startingPrice: 14000,
    priceDisplay: "From ₦14,000",
    turnaround: "4–6 days",
    sizes: "Custom tailored (UK 6–24)",
    image: "/images/atamfa-detail.jpg",
    objectPosition: "object-center",
    description:
      "Tailored from crisp earth-tone Atamfa for polished daytime gatherings, workwear elegance, and family visits across Kano and beyond.",
  },
  {
    id: "zahra-lace-detail-edition",
    name: "Zahra Embroidered Lace Gown",
    categoryLabel: "Lace",
    audience: "women",
    filters: ["women", "lace"],
    fabric: "Soft Guipure & French Cord Lace",
    beadworkNotes:
      "Hand-appliquéd floral lace motifs with soft gold seed-bead highlights along the bodice and hem",
    startingPrice: 36000,
    priceDisplay: "From ₦36,000",
    turnaround: "10–14 days",
    sizes: "Bespoke made-to-measure",
    image: "/images/lace-detail.jpg",
    objectPosition: "object-center",
    description:
      "Romantic antique-gold floral lace anchored on silky nude-champagne lining. Crafted with generous hem sweep and concealed back zip for a seamless custom drape.",
  },
  {
    id: "khadija-abaya-matching-veil",
    name: "Khadija Luxe Abaya & Veil Set",
    categoryLabel: "Abaya",
    audience: "women",
    filters: ["women", "abayas", "veils-turbans"],
    fabric: "Matte Nidha & Silk-Chiffon",
    beadworkNotes:
      "Delicate hand-beaded cuff cuffs and whisper-thin beaded edge across the matching chiffon scarf",
    startingPrice: 32000,
    priceDisplay: "From ₦32,000",
    turnaround: "7–10 days",
    sizes: "Custom tailored length & sleeve drape",
    image: "/images/hero.jpg",
    objectPosition: "object-[72%_top]",
    tag: "Complete Set",
    description:
      "A luminous ivory-champagne abaya silhouette featuring intricate hand beadwork straight down the front placket and wide sweeping sleeves, paired with a matching draped veil.",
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
    title: "The Ivory Pearl T-Bubu",
    subtitle: "Hand-Beaded Silk Satin",
    image: "/images/tbubu.jpg",
    href: "/collection?category=t-bubu",
    objectPosition: "object-top",
  },
  {
    id: "lb-2",
    title: "Sand-Taupe Modesty",
    subtitle: "Silk Crepe Abaya & Veil",
    image: "/images/abaya.jpg",
    href: "/collection?category=abayas",
    objectPosition: "object-top",
  },
  {
    id: "lb-3",
    title: "Earth-Tone Heritage",
    subtitle: "Precision-Cut Atamfa",
    image: "/images/atamfa.jpg",
    href: "/collection?category=atamfa",
    objectPosition: "object-top",
  },
  {
    id: "lb-4",
    title: "Champagne Cord Lace",
    subtitle: "Bridal & Occasion Edit",
    image: "/images/lace.jpg",
    href: "/collection?category=lace",
    objectPosition: "object-top",
  },
  {
    id: "lb-5",
    title: "Sculpted Finishing Touches",
    subtitle: "Silk Turbans & Mules",
    image: "/images/shoes.jpg",
    href: "/collection?category=shoes",
    objectPosition: "object-center",
  },
  {
    id: "lb-6",
    title: "Little Heirloom Couture",
    subtitle: "Festive Kids Bubu",
    image: "/images/kids.jpg",
    href: "/collection?category=kids",
    objectPosition: "object-top",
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

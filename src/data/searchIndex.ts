import { isChristmasSaleActive } from "./saleSkus";

export type SearchEntry = {
  title: string;
  href: string;
  description: string;
  keywords: string[];
};

export const searchIndex: SearchEntry[] = [
  {
    title: "The Christmas Edit",
    href: "/shop/christmas-edit",
    description: "Explore festive sarees, ready-to-wear styles, and fabrics to tailor for Christmas.",
    keywords: ["christmas", "festive", "holiday", "christmas collection"],
  },
  {
    title: "Churidar Fabrics",
    href: "/shop/churidars",
    description: "Pick a fabric by price tier and we stitch it to your size.",
    keywords: ["churidar", "churidars", "churidar fabrics", "salwar", "kameez", "stitching"],
  },
  {
    title: "Nighties & Loungewear",
    href: "/shop/nighties-loungewear",
    description: "Nighty fabrics, or ready-made nighties by Nakshatra.",
    keywords: ["nighty", "nighties", "loungewear", "nightwear", "sleepwear"],
  },
  {
    title: "Nighty Fabrics",
    href: "/shop/nighties-loungewear/fabrics",
    description: "One flat rate on all nighty fabric, stitched to your size.",
    keywords: ["nighty fabric", "nighty fabrics", "nightwear fabric"],
  },
  {
    title: "Ready Made Nighties",
    href: "/shop/nighties-loungewear/ready-made",
    description: "Finished nighties by Nakshatra, ready to wear.",
    keywords: ["ready made nighty", "nakshatra", "ready made nighties"],
  },
  {
    title: "Sarees",
    href: "/shop/sarees",
    description: "Ready-made sarees with the blouse stitched to match.",
    keywords: ["saree", "sarees", "blouse", "blouse stitching"],
  },
  {
    title: "Readymade Wear",
    href: "/shop/readymade-wear",
    description: "Finished pieces, ready to wear — no stitching needed.",
    keywords: ["readymade", "ready made", "premium wear", "dress", "dresses"],
  },
  {
    title: "Women's Jewellery",
    href: "/shop/jewellery",
    description: "Earrings, bangles & necklace sets.",
    keywords: ["jewellery", "jewelry", "earrings", "bangles", "necklace"],
  },
  {
    title: "Kids Wear",
    href: "/shop/kids",
    description: "Comfy, playful & festive picks for kids.",
    keywords: ["kids", "children", "kids wear", "festive"],
  },
  {
    title: "Men's Wear",
    href: "/shop/mens",
    description: "Shirts, kurtas & ethnic sets.",
    keywords: ["men", "mens", "men's wear", "shirts", "kurtas"],
  },
  {
    title: "Custom Stitching",
    href: "/custom-stitching",
    description: "How our fabric + stitching process works, start to finish.",
    keywords: ["custom stitching", "stitching", "tailoring", "measurements", "bring your own fabric"],
  },
  ...(isChristmasSaleActive ? [
    {
      title: "Sale",
      href: "/shop/sale",
      description: "Discounted DZANE pieces, while stocks last.",
      keywords: ["sale", "discount", "offer", "clearance"],
    },
  ] : []),
  {
    title: "About Us",
    href: "/about",
    description: "Our story — founder Usha Balan and DZANE's journey.",
    keywords: [
      "about",
      "founder",
      "usha balan",
      "story",
      "sreelakshmi collections",
      "history",
    ],
  },
  {
    title: "Visit Our Studio",
    href: "/#visit-studio",
    description: "Our stitching studio in Cheriyapallithazham, Kothamangalam.",
    keywords: ["studio", "visit", "location", "address", "kothamangalam", "store"],
  },
  {
    title: "Offers & Rewards",
    href: "/#offers-heading",
    description: "Points, rewards and free shipping.",
    keywords: [
      "offers",
      "rewards",
      "points",
      "discount",
      "loyalty",
      "free shipping",
    ],
  },
  {
    title: "Customer Reviews",
    href: "/#customer-reviews",
    description: "Real reviews from women who've worn DZANE.",
    keywords: ["reviews", "testimonials", "feedback", "ratings"],
  },
  {
    title: "How We Work",
    href: "/#how-we-work",
    description: "3 ways to shop with us — ready-made, fabric + stitching, or bring your own fabric.",
    keywords: [
      "how it works",
      "custom stitching",
      "tailoring",
      "bring your own fabric",
      "fabric",
      "process",
    ],
  },
  {
    title: "Contact & Support",
    href: "/#trust-bar",
    description: "Shipping, returns, customer support and payment info.",
    keywords: [
      "contact",
      "support",
      "whatsapp",
      "phone",
      "shipping",
      "returns",
      "payment",
      "upi",
      "gpay",
    ],
  },
];

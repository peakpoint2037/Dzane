import { collectionNames } from "./categories";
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
    description: "Explore selected festive sarees in The Christmas Edit by DZANE.",
    keywords: ["christmas", "festive", "holiday", "christmas collection"],
  },
  {
    title: collectionNames.fabrics,
    href: "/shop/churidars",
    description: "Choose a fabric and have it stitched to your measurements.",
    keywords: ["churidar", "churidars", "churidar fabrics", "salwar", "kameez", "stitching"],
  },
  {
    title: collectionNames.lounge,
    href: "/shop/nighties-loungewear",
    description: "Nighty fabrics, or ready-made nighties by Nakshatra.",
    keywords: ["nighty", "nighties", "loungewear", "nightwear", "sleepwear"],
  },
  {
    title: collectionNames.nightyFabrics,
    href: "/shop/nighties-loungewear/fabrics",
    description: "One flat rate on all nighty fabric, stitched to your size.",
    keywords: ["nighty fabric", "nighty fabrics", "nightwear fabric"],
  },
  {
    title: collectionNames.nighties,
    href: "/shop/nighties-loungewear/ready-made",
    description: "Finished nighties by Nakshatra, ready to wear.",
    keywords: ["ready made nighty", "nakshatra", "ready made nighties"],
  },
  {
    title: collectionNames.sarees,
    href: "/shop/sarees",
    description: "Ready-made sarees. Blouse stitching is available at a separate charge.",
    keywords: ["saree", "sarees", "blouse", "blouse stitching"],
  },
  {
    title: collectionNames.readyToWear,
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
      title: "Sweet Deals",
      href: "/shop/sale",
      description: "Discounted DZANE pieces, while stocks last.",
      keywords: ["sale", "discount", "offer", "clearance"],
    },
  ] : []),
  {
    title: "Our Story",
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
    title: "Styled in DZANE",
    href: "/reviews",
    description: "A customer photo gallery featuring studio tailoring and ready-to-wear looks.",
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

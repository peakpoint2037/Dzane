export const collectionNames = {
  readyToWear: "Ready-to-Wear Edit",
  fabrics: "Fabric Finds",
  lounge: "Cozy Lounge",
  nightyFabrics: "Dreamy Nighty Fabrics",
  nighties: "Cozy Nighties",
  sarees: "Saree Stories",
} as const;

export const collectionNamesBySlug: Readonly<Record<string, string>> = {
  "readymade-wear": collectionNames.readyToWear,
  "churidar-fabric": collectionNames.fabrics,
  "nighties-loungewear": collectionNames.lounge,
  "nighty-fabric": collectionNames.nightyFabrics,
  "ready-made-nighties": collectionNames.nighties,
  sarees: collectionNames.sarees,
};

export type Category = {
  title: string;
  href: string;
  cta: string;
  gradient: string;
  image?: string;
  imageFocus?: string;
  imageScale?: number;
};

export const categories: Category[] = [
  {
    title: "Custom Stitching",
    href: "/custom-stitching",
    cta: "Learn More",
    gradient: "from-stone-300/70 via-cream-dark to-cream",
    image: "/images/category-custom-stitching-v2.webp",
  },
  {
    title: collectionNames.readyToWear,
    href: "/shop/readymade-wear",
    cta: "Shop Now",
    gradient: "from-fuchsia-200/60 via-cream-dark to-cream",
    image: "/images/ready-to-wear-christmas-portrait.webp",
    imageFocus: "object-[center_28%]",
  },
  {
    title: collectionNames.fabrics,
    href: "/shop/churidars",
    cta: "Shop Now",
    gradient: "from-emerald-200/60 via-cream-dark to-cream",
    image: "/images/fabric-finds-christmas-portrait.webp",
    imageFocus: "object-[center_28%]",
    imageScale: 1.14,
  },
  {
    title: collectionNames.lounge,
    href: "/shop/nighties-loungewear",
    cta: "Shop Now",
    gradient: "from-rose-200/70 via-cream-dark to-cream",
    image: "/images/christmas-edit-loungewear.webp",
  },
  {
    title: collectionNames.sarees,
    href: "/shop/sarees",
    cta: "Shop Now",
    gradient: "from-amber-200/70 via-cream-dark to-cream",
    image: "/images/christmas-edit-sarees.webp",
    imageFocus: "object-[center_25%]",
  },
];

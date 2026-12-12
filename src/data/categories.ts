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
    title: "Ready-to-Wear Edit",
    href: "/shop/readymade-wear",
    cta: "Shop Now",
    gradient: "from-fuchsia-200/60 via-cream-dark to-cream",
    image: "/images/ready-to-wear-christmas-portrait.webp",
    imageFocus: "object-[center_28%]",
  },
  {
    title: "Fabric Finds",
    href: "/shop/churidars",
    cta: "Shop Now",
    gradient: "from-emerald-200/60 via-cream-dark to-cream",
    image: "/images/fabric-finds-christmas-portrait.webp",
    imageFocus: "object-[center_28%]",
    imageScale: 1.14,
  },
  {
    title: "Cozy Lounge",
    href: "/shop/nighties-loungewear",
    cta: "Shop Now",
    gradient: "from-rose-200/70 via-cream-dark to-cream",
    image: "/images/christmas-edit-loungewear.webp",
  },
  {
    title: "Sarees",
    href: "/shop/sarees",
    cta: "Shop Now",
    gradient: "from-amber-200/70 via-cream-dark to-cream",
    image: "/images/christmas-edit-sarees.webp",
    imageFocus: "object-[center_25%]",
  },
];

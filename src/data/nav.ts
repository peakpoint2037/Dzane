export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "New Arrivals", href: "/shop/new-arrivals" },
  { label: "Cozy Lounge", href: "/shop/nighties-loungewear" },
  { label: "Fabric Finds", href: "/shop/churidars" },
  { label: "Ready-to-Wear Edit", href: "/shop/readymade-wear" },
  { label: "Sarees", href: "/shop/sarees" },
  { label: "Custom Stitching", href: "/custom-stitching" },
  { label: "Sweet Deals", href: "/shop/sale" },
  { label: "Our Story", href: "/about" },
];

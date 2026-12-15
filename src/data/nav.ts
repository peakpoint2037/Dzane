import { collectionNames } from "./categories";
import { isChristmasSaleActive } from "./saleSkus";

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "/" },
  { label: "The Christmas Edit", href: "/shop/christmas-edit" },
  { label: collectionNames.lounge, href: "/shop/nighties-loungewear" },
  { label: collectionNames.fabrics, href: "/shop/churidars" },
  { label: collectionNames.readyToWear, href: "/shop/readymade-wear" },
  { label: collectionNames.sarees, href: "/shop/sarees" },
  ...(isChristmasSaleActive ? [{ label: "Sweet Deals", href: "/shop/sale" }] : []),
  { label: "Our Story", href: "/about" },
  { label: "Styled in DZANE", href: "/reviews" },
];

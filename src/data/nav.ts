import { collectionNames } from "./categories";
import { isChristmasSaleActive, seasonSaleName } from "./saleSkus";

export type NavLink = {
  label: string;
  href: string;
};

export const navLinks: NavLink[] = [
  { label: collectionNames.christmas, href: "/shop/christmas-edit" },
  { label: collectionNames.fabrics, href: "/shop/churidars" },
  { label: collectionNames.readyToWear, href: "/shop/readymade-wear" },
  { label: collectionNames.sarees, href: "/shop/sarees" },
  ...(isChristmasSaleActive ? [{ label: seasonSaleName, href: "/shop/sale" }] : []),
  { label: "Our Story", href: "/about" },
  { label: "Styled in DZANE", href: "/reviews" },
];

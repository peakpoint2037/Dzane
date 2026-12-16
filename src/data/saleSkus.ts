import type { PublicProduct } from "@/lib/products";

export const christmasDiscount = 20;
export const churidarDiscount = 10;
export const seasonSaleName = "Season’s Sweet Deals";
export const christmasSaleDescription = `${christmasDiscount}% off selected sarees and ${churidarDiscount}% off the Noelle Floral Embroidered Churidar Fabric Set.`;

const discountedSareeIds: readonly string[] = [
  "37609d6e-7828-45f3-a1a3-028af0740fbd",
  "b59c34c0-76a7-49c7-b9bb-81a5140ab00f",
  "45e3184f-b1a4-45b4-895a-2a7cb2829c45",
  "7787832b-1ec3-4b03-9906-b64df7c3866f",
];

const discountedChuridarIds: readonly string[] = [
  "1727fa99-cfde-4b56-adcd-2f0a61b1cef4", // Pink
  "3ef72463-2a8f-473f-be67-d3018d1d750a", // Teal
  "fa019351-36b0-4f3d-b5da-0bde76e29adc", // Rust
  "dd58ebfa-d71b-4c8b-90fa-e37c3e0e02f4", // Olive
];

export const christmasEditProductIds = [
  ...discountedSareeIds,
  "5823852a-f540-4c95-b341-99d4258533c1",
  ...discountedChuridarIds,
];
export const isChristmasSaleActive = (christmasDiscount > 0 && discountedSareeIds.length > 0) || (churidarDiscount > 0 && discountedChuridarIds.length > 0);

export function getSaleDiscount(product: PublicProduct): number {
  if (!product.inStock || product.sellingPrice <= 0) return 0;
  if (discountedSareeIds.includes(product.id)) return christmasDiscount;
  if (discountedChuridarIds.includes(product.id)) return churidarDiscount;
  return 0;
}

export function getSalePrice(product: PublicProduct): number | null {
  const discount = getSaleDiscount(product);
  if (discount <= 0) return null;

  const regularPriceInPaise = Math.round(product.sellingPrice * 100);
  return Math.ceil((regularPriceInPaise * (100 - discount)) / 10_000);
}

import type { PublicProduct } from "@/lib/products";

export const christmasDiscount = 20;

const discountedSareeIds: readonly string[] = [
  "37609d6e-7828-45f3-a1a3-028af0740fbd",
  "b59c34c0-76a7-49c7-b9bb-81a5140ab00f",
  "45e3184f-b1a4-45b4-895a-2a7cb2829c45",
  "7787832b-1ec3-4b03-9906-b64df7c3866f",
];

export const christmasEditProductIds = [
  ...discountedSareeIds,
  "5823852a-f540-4c95-b341-99d4258533c1",
];
export const isChristmasSaleActive = christmasDiscount > 0 && discountedSareeIds.length > 0;

export function getSalePrice(product: PublicProduct): number | null {
  if (
    !isChristmasSaleActive ||
    !product.inStock ||
    product.sellingPrice <= 0 ||
    !discountedSareeIds.includes(product.id)
  ) {
    return null;
  }

  const regularPriceInPaise = Math.round(product.sellingPrice * 100);
  return Math.ceil((regularPriceInPaise * (100 - christmasDiscount)) / 10_000);
}

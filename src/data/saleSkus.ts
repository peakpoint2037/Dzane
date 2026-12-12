import type { PublicProduct } from "@/lib/products";

// Set to a positive percentage when a Christmas sale is active.
export const christmasDiscount = 0;
export const isChristmasSaleActive = christmasDiscount > 0;

// Leave empty to include all in-stock products, or list SKUs to limit eligibility.
export const saleSkus: string[] = [];

export function getSalePrice(product: PublicProduct): number | null {
  if (
    !isChristmasSaleActive ||
    !product.inStock ||
    product.sellingPrice <= 0 ||
    (saleSkus.length > 0 && !saleSkus.includes(product.sku))
  ) {
    return null;
  }

  return Math.round(product.sellingPrice * (100 - christmasDiscount)) / 100;
}

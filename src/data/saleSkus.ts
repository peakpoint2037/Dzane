import type { PublicProduct } from "@/lib/products";

export const christmasDiscount = 10;

// Leave empty to include all in-stock products, or list SKUs to limit eligibility.
export const saleSkus: string[] = [];

export function getSalePrice(product: PublicProduct): number | null {
  if (
    !product.inStock ||
    product.sellingPrice <= 0 ||
    (saleSkus.length > 0 && !saleSkus.includes(product.sku))
  ) {
    return null;
  }

  return Math.round(product.sellingPrice * (100 - christmasDiscount)) / 100;
}

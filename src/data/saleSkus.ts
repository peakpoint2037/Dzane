import type { PublicProduct } from "@/lib/products";

export const christmasDiscount = 20;
export const churidarDiscount = 10;
const readyToWearDiscount = 20;
export const saleName = "Sale";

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

// Keep the last advertised price visible for these sets after they sell out.
const soldOutSalePrices = new Map<string, number>([
  ["885d9ab4-0b3d-41ec-b607-40c9af0e78f1", 2399], // Ivory Holly
  ["05aa0c43-3b75-45a9-8fbc-e8399d0d2982", 2399], // Cinnamon Grace
]);

const discountedReadyToWearIds: readonly string[] = [
  "7a58902a-7a33-4e28-b8cb-06bc74dc76c4",
  ...soldOutSalePrices.keys(),
];

const fixedReadyToWearPrices = new Map<string, number>([
  ["4b04420b-30ae-40e8-9db4-d4b5a4299b89", 2399], // Ember Brown Embroidered Kurta
  ["d02f1068-4dea-4ffc-8e3a-6eda5954590c", 2399], // Pistachio Bloom Churidar Set
  ["326425da-7ef6-4c81-b412-698b98813bfc", 699], // Berry Floral Straight Top
  ["c490244b-9e3f-441f-ae2d-86cda43fbc93", 1099], // Peach Everyday Motif Kurta
  ["231c223a-916d-4153-ba37-1e0b14e63a0d", 1699], // Magenta Border Detail Churidar Set
  ["9522dd97-12ed-4db4-987a-f73193da0885", 1699], // Rose Pink Floral Churidar Set
  ["303f7db5-b6ae-4b8c-97f0-2f380f7d6c56", 1699], // Plum Classic Embellished Churidar Set
  ["c186af0f-fc9a-4eab-b1f2-d4ee03ad7724", 1699], // Wine Embroidered Yoke Churidar Set
  ["b380e80f-cd9b-47a7-8002-216a89f4a4f8", 1499], // Heritage Panel Churidar Set- Olive
  ["ec8a5564-0ef1-488d-8364-3c0bc1c52b68", 1499], // Heritage Panel Churidar Set - Wine
]);

const fixedFabricPrices = new Map<string, number>([
  ["b475f342-02bc-465c-b947-45be1a4b383b", 999], // Ivory Rosevine Silk Churidar Fabric Set
  ["5538ab80-35f8-4b90-af2f-c8ac714f1011", 899], // Rose Trellis Semi-Linen Churidar Fabric Set
  ["307d3e46-e84c-4424-83a0-6b888a592764", 1299], // Rosewood Garden Churidar Fabric - Rust and Teal
  ["91983c0b-0b93-4420-8152-b178a7b99273", 1299], // Rosewood Garden Churidar Fabric - Wine Rose
  ["3075d21d-2196-4e7e-bfcb-7b1002401e4f", 1299], // Rosewood Garden Churidar Fabric - Olive Rose
  ["2941b855-46be-4a40-9449-a72ecea7906d", 1199], // Garden Whisper - Olive Garden
  ["885ef989-2db2-4d80-96f4-23fe52f731b8", 1199], // Garden Whisper - Vintage Wine
  ["0ae911c1-ee9e-44c1-a619-09515519ba1f", 1199], // Garden Whisper - Sage Green
  ["98f27c09-2e22-488a-bb7c-1686e75524ce", 1199], // Garden Whisper - Warm Taupe
]);

const regularSalePrices = new Map<string, number>([
  ["63386ee1-b4e0-497a-af1a-5df09612d2e1", 699], // Berry Printed Straight Kurti
  ["07389d93-a6a8-4f40-868b-ba42adf306d1", 999], // Mustard Panel Kurta
  ["dc61bdfa-490b-4826-ad6c-3b0d9dd1206d", 1799], // Aqua Embroidered Churidar Set
  ["504cadb0-8379-4b36-a79a-45c52b303feb", 1599], // Rust Grid Classic Saree
  ["1417bd3e-b346-4d2e-88a3-203799391adb", 1099], // Emerald Madhavi Butta Saree
  ["2ed72742-a1cd-4d88-b575-7526855dc721", 1599], // Peacock Teal Saree
  ["e356fca5-f72e-431a-b09d-4dcf49f24777", 599], // Roselle Bloom Churidar Fabric - Deep Teal
  ["b7414726-1513-4a3b-96ae-fa6c214ff9c7", 599], // Roselle Bloom Churidar Fabric - Golden Mustard
  ["7aa6caee-4c60-4a18-85ff-b4701af811da", 599], // Roselle Bloom Churidar Fabric - Taupe Brown
  ["9303e804-c180-4737-bcea-603aadb6e0bb", 599], // Roselle Bloom Churidar Fabric - Dusty Mauve
]);

export const christmasEditProductIds = [
  ...discountedReadyToWearIds,
  ...fixedReadyToWearPrices.keys(),
  ...discountedSareeIds,
  "5823852a-f540-4c95-b341-99d4258533c1",
  ...discountedChuridarIds,
  ...fixedFabricPrices.keys(),
];
export const saleProductIds = [...new Set([...christmasEditProductIds, ...regularSalePrices.keys()])];

export const isChristmasSaleActive =
  (christmasDiscount > 0 && discountedSareeIds.length > 0) ||
  (churidarDiscount > 0 && discountedChuridarIds.length > 0) ||
  (readyToWearDiscount > 0 && discountedReadyToWearIds.length > 0) ||
  fixedReadyToWearPrices.size > 0 ||
  fixedFabricPrices.size > 0 ||
  regularSalePrices.size > 0;

function getSaleDiscount(product: PublicProduct): number {
  if (product.sellingPrice <= 0) return 0;
  if (discountedSareeIds.includes(product.id)) return christmasDiscount;
  if (discountedChuridarIds.includes(product.id)) return churidarDiscount;
  if (discountedReadyToWearIds.includes(product.id)) return readyToWearDiscount;
  return 0;
}

export function getSalePrice(product: PublicProduct): number | null {
  if (!product.inStock) {
    const lastPrice = soldOutSalePrices.get(product.id);
    return lastPrice !== undefined && lastPrice < product.sellingPrice ? lastPrice : null;
  }

  const fixedPrice = regularSalePrices.get(product.id) ?? fixedReadyToWearPrices.get(product.id) ?? fixedFabricPrices.get(product.id);
  if (fixedPrice !== undefined) {
    return fixedPrice < product.sellingPrice ? fixedPrice : null;
  }

  const discount = getSaleDiscount(product);
  if (discount <= 0) return null;

  const regularPriceInPaise = Math.round(product.sellingPrice * 100);
  const discountedPrice = Math.ceil((regularPriceInPaise * (100 - discount)) / 10_000);
  const nearestPriceEndingIn99 = Math.round((discountedPrice + 1) / 100) * 100 - 1;
  const highestSalePrice = Math.ceil((regularPriceInPaise + 100) / 10_000) * 100 - 101;
  const salePrice = Math.min(nearestPriceEndingIn99, highestSalePrice);

  return salePrice > 0 ? salePrice : null;
}

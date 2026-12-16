import { christmasEditProductIds, saleProductIds } from "@/data/saleSkus";

const API_BASE =
  process.env.PRODUCTS_API_URL ??
  "https://textile-admin-backend-1tre.onrender.com";

export type PublicProduct = {
  id: string;
  sku: string;
  name: string;
  description: string | null;
  categoryId: string | null;
  categoryName: string | null;
  categorySlug: string | null;
  size: string | null;
  color: string | null;
  sellingPrice: number;
  stockStatus: "IN_STOCK" | "LOW" | "OUT_OF_STOCK";
  inStock: boolean;
  primaryImageUrl: string | null;
  imageCount: number;
};

export type PublicProductImage = {
  id: string;
  imageUrl: string;
  altText: string | null;
  sortOrder: number;
  isPrimary: boolean;
};

export type PublicProductDetail = PublicProduct & {
  images: PublicProductImage[];
};

export type ProductQuery = {
  page?: number;
  limit?: number;
  search?: string;
  category?: string;
  size?: string;
  color?: string;
  sortBy?: "name" | "sellingPrice" | "createdAt";
  sortDir?: "asc" | "desc";
};

export type ProductPage = {
  items: PublicProduct[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

const EMPTY_PAGE: ProductPage = {
  items: [],
  pagination: { page: 1, limit: 0, total: 0, totalPages: 0 },
};

const hiddenCategorySlugs = new Set(["nighties-loungewear", "nighty-fabric", "ready-made-nighties"]);

function isVisibleInStorefront(product: PublicProduct): boolean {
  if (product.categorySlug && hiddenCategorySlugs.has(product.categorySlug)) return false;
  return product.inStock || product.sellingPrice >= 1000;
}

// Backend is on Render's free tier and can cold-start slowly, so this is
// generous, and failures degrade to an empty page rather than breaking the
// page render — callers should have a fallback UI for the empty case.
export async function fetchProducts(
  query: ProductQuery = {}
): Promise<ProductPage> {
  const params = new URLSearchParams();
  for (const [key, value] of Object.entries(query)) {
    if (value !== undefined && value !== "") params.set(key, String(value));
  }

  try {
    const res = await fetch(
      `${API_BASE}/api/public/products?${params.toString()}`,
      {
        signal: AbortSignal.timeout(28000),
        next: { revalidate: 60 },
      }
    );
    if (!res.ok) return EMPTY_PAGE;
    const json = await res.json();
    if (!json?.success) return EMPTY_PAGE;
    const page = json.data as ProductPage;
    return { ...page, items: page.items.filter(isVisibleInStorefront) };
  } catch {
    return EMPTY_PAGE;
  }
}

export async function fetchCatalogProducts(
  filters: Omit<ProductQuery, "page" | "limit">,
): Promise<PublicProduct[]> {
  const query = { ...filters, limit: 100 };
  const firstPage = await fetchProducts(query);
  const remainingPages = await Promise.all(
    Array.from({ length: Math.max(0, firstPage.pagination.totalPages - 1) }, (_, index) =>
      fetchProducts({ ...query, page: index + 2 }),
    ),
  );

  return [firstPage, ...remainingPages].flatMap(({ items }) => items);
}

export async function fetchAvailableProducts(category: string): Promise<PublicProduct[]> {
  const products = await fetchCatalogProducts({ category });
  return products.filter((product) => product.inStock);
}

// Returns null for a missing/inactive product (404) or any fetch failure —
// callers should render a not-found style fallback in that case.
export async function fetchProduct(
  id: string
): Promise<PublicProductDetail | null> {
  try {
    const res = await fetch(`${API_BASE}/api/public/products/${id}`, {
      signal: AbortSignal.timeout(28000),
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    const json = await res.json();
    if (!json?.success) return null;
    const product = json.data as PublicProductDetail;
    return isVisibleInStorefront(product) ? product : null;
  } catch {
    return null;
  }
}

async function fetchProductsById(ids: readonly string[]): Promise<PublicProduct[]> {
  const products = await Promise.all(ids.map(fetchProduct));
  return products
    .filter((product) => product !== null)
    .map(({ images, ...product }) => ({
      ...product,
      primaryImageUrl:
        product.primaryImageUrl ??
        images.find((image) => image.isPrimary)?.imageUrl ??
        images[0]?.imageUrl ??
        null,
    }));
}

export function fetchChristmasEditProducts(): Promise<PublicProduct[]> {
  return fetchProductsById(christmasEditProductIds);
}

export async function fetchSaleProducts(): Promise<PublicProduct[]> {
  const products = await fetchProductsById(saleProductIds);
  const categoryOrder = new Map([["readymade-wear", 0], ["sarees", 1], ["churidar-fabric", 2]]);
  return products.sort((a, b) =>
    (categoryOrder.get(a.categorySlug ?? "") ?? 3) - (categoryOrder.get(b.categorySlug ?? "") ?? 3),
  );
}

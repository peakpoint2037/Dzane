import FabricPhotoNote from "@/components/FabricPhotoNote";
import { collectionNamesBySlug } from "@/data/categories";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import ProductGallery from "@/components/ProductGallery";
import { WhatsAppIcon } from "@/components/icons";
import { whatsappContacts } from "@/data/contacts";
import { fetchProduct } from "@/lib/products";
import { getSaleDiscount, getSalePrice, seasonSaleName } from "@/data/saleSkus";

// Backend can cold-start slowly on Render's free tier — give it room
// to wake up before Vercel kills the request.
export const maxDuration = 30;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await fetchProduct(id);
  if (!product) return { title: "Product Not Found | DZANE" };
  return {
    title: `${product.name} | DZANE`,
    description: product.description ?? `${product.name} from DZANE.`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await fetchProduct(id);

  if (!product) notFound();

  const salePrice = getSalePrice(product);
  const categoryName = (product.categorySlug && collectionNamesBySlug[product.categorySlug]) || product.categoryName;
  const orderContact = whatsappContacts[0];
  const waHref = `https://wa.me/${orderContact.phone}?text=${encodeURIComponent(
    `Hi DZANE! I'd like to order ${product.name} (${product.sku}).` +
      (salePrice === null ? "" : ` Christmas Sale price: INR ${salePrice}.`)
  )}`;

  return (
    <>
      <Header />
      <main className="flex-1 bg-cream">
        <section className="mx-auto max-w-4xl px-6 py-10">
          <div className="grid gap-10 sm:grid-cols-2">
            <ProductGallery images={product.images} productName={product.name} />

            <div>
              {categoryName && (
                <p className="text-xs uppercase tracking-wide text-ink/40">
                  {categoryName}
                </p>
              )}
              <h1 className="mt-1 font-serif text-2xl text-ink sm:text-3xl">
                {product.name}
              </h1>

              {(product.color || product.size) && (
                <p className="mt-2 text-sm text-ink/60">
                  {[product.color, product.size].filter(Boolean).join(" · ")}
                </p>
              )}

              <p className="mt-4 font-serif text-3xl text-gold">
                {salePrice !== null ? (
                  <>
                    <del className="mr-3 text-lg text-ink/60">&#8377;{product.sellingPrice}</del>
                    <span className="text-[var(--cherry)]">&#8377;{salePrice}</span>
                    <span className="ml-3 text-sm font-semibold text-[var(--cherry)]">
                      {seasonSaleName} &middot; {getSaleDiscount(product)}% off
                    </span>
                  </>
                ) : (
                  <>&#8377;{product.sellingPrice}</>
                )}
              </p>

              <p className="mt-1 text-xs uppercase tracking-wide text-ink/40">
                {product.inStock
                  ? product.stockStatus === "LOW"
                    ? "Low Stock"
                    : "In Stock"
                  : "Out of Stock"}
              </p>

              {product.categorySlug === "churidar-fabric" && (
                <FabricPhotoNote product={`${product.name} (${product.sku})`} />
              )}
              {product.description && (
                <p className="mt-6 text-sm leading-relaxed text-ink/70">
                  {product.description}
                </p>
              )}

              {product.inStock && (
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-8 inline-flex items-center gap-2 rounded-sm bg-olive px-8 py-3 text-xs font-semibold uppercase tracking-widest text-cream transition-colors hover:bg-olive-light"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  Order via WhatsApp
                </a>
              )}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}

"use client";

import { useMemo, useState } from "react";
import ProductGrid from "./ProductGrid";
import type { PublicProduct } from "@/lib/products";

export default function ProductBrowser({
  products,
  dense = false,
}: {
  products: PublicProduct[];
  dense?: boolean;
}) {
  const [color, setColor] = useState("");

  const colors = useMemo(() => {
    const set = new Set<string>();
    for (const p of products) {
      if (p.color) set.add(p.color);
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [products]);

  const filtered = color ? products.filter((product) => product.color === color) : products;

  function clearFilters() {
    setColor("");
  }

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-3">
        {colors.length > 1 && (
          <div className="flex items-center gap-2 text-xs">
            <label htmlFor="filter-by" className="text-ink/50">
              Filter By
            </label>
            <select
              id="filter-by"
              value={color}
              onChange={(e) => setColor(e.target.value)}
              className="rounded-sm border border-ink/15 bg-white px-2 py-1.5 text-ink focus:border-gold focus:outline-none"
            >
              <option value="">All Colors</option>
              {colors.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        )}

        {color && (
          <button
            type="button"
            onClick={clearFilters}
            className="text-xs font-medium text-ink/50 underline underline-offset-2 hover:text-gold"
          >
            Clear filters
          </button>
        )}
      </div>

      {filtered.length > 0 ? (
        <ProductGrid products={filtered} dense={dense} />
      ) : (
        <p className="rounded-md border border-dashed border-ink/15 bg-white/40 px-6 py-10 text-center text-sm text-ink/50">
          No products match these filters.
        </p>
      )}
    </div>
  );
}

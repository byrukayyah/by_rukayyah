"use client";

import { useState, useMemo } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Sparkles } from "lucide-react";
import {
  CATALOG_ITEMS,
  COLLECTION_FILTERS,
  CatalogItem,
  FilterCategoryId,
} from "@/data/catalog";
import ProductCard from "./ProductCard";
import ProductModal from "./ProductModal";

const VALID_IDS = new Set<string>(COLLECTION_FILTERS.map((f) => f.id));

function normalizeCategory(param: string | null): FilterCategoryId {
  if (!param) return "all";
  const cleaned = param.toLowerCase().trim();
  if (VALID_IDS.has(cleaned)) return cleaned as FilterCategoryId;
  // Friendly aliases
  if (cleaned === "veils" || cleaned === "turbans" || cleaned === "veil") {
    return "veils-turbans";
  }
  if (cleaned === "tbubu" || cleaned === "beaded-t-bubu") return "t-bubu";
  if (cleaned === "abaya") return "abayas";
  if (cleaned === "kids-wears") return "kids";
  return "all";
}

export default function CollectionClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const activeFilter = normalizeCategory(searchParams.get("category"));
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);

  const handleFilterClick = (id: FilterCategoryId) => {
    const nextUrl =
      id === "all" ? "/collection" : `/collection?category=${id}`;
    router.replace(nextUrl, { scroll: false });
  };

  const filteredItems = useMemo(() => {
    if (activeFilter === "all") return CATALOG_ITEMS;
    return CATALOG_ITEMS.filter((item) => item.filters.includes(activeFilter));
  }, [activeFilter]);

  const activeLabel =
    COLLECTION_FILTERS.find((f) => f.id === activeFilter)?.label ?? "All";

  return (
    <div>
      {/* Interactive Filter Tabs */}
      <div className="border-b border-border-warm pb-5">
        <div
          role="tablist"
          aria-label="Filter collection by category"
          className="flex items-center gap-2 sm:gap-2.5 overflow-x-auto no-scrollbar pb-1"
        >
          {COLLECTION_FILTERS.map((filter) => {
            const isActive = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => handleFilterClick(filter.id)}
                className={`shrink-0 px-4 py-2 text-[11px] uppercase tracking-[0.18em] border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? "bg-charcoal border-charcoal text-ivory"
                    : "bg-surface border-border-warm text-stone hover:border-taupe-dark hover:text-charcoal"
                }`}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-2 text-xs text-stone">
          <p>
            Showing{" "}
            <span className="font-medium text-charcoal">
              {filteredItems.length}
            </span>{" "}
            {filteredItems.length === 1 ? "piece" : "pieces"} in{" "}
            <span className="font-medium text-charcoal">{activeLabel}</span>
          </p>
          <p className="inline-flex items-center gap-1.5 text-gold-dark">
            <Sparkles className="w-3.5 h-3.5" strokeWidth={1.6} />
            Starting prices from ₦10,000 · Custom made-to-measure
          </p>
        </div>
      </div>

      {/* Responsive Product Grid */}
      {filteredItems.length > 0 ? (
        <div className="mt-10 grid grid-cols-1 gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item) => (
            <ProductCard
              key={item.id}
              item={item}
              onSelect={setSelectedItem}
            />
          ))}
        </div>
      ) : (
        <div className="mt-14 bg-surface border border-border-warm p-12 text-center">
          <p className="font-serif text-2xl text-charcoal">
            No garments found in this category yet.
          </p>
          <p className="mt-2 text-sm text-stone">
            Explore all pieces or send us a bespoke request on WhatsApp.
          </p>
          <button
            type="button"
            onClick={() => handleFilterClick("all")}
            className="mt-6 bg-charcoal px-6 py-3 text-[11px] uppercase tracking-[0.2em] text-ivory hover:bg-gold hover:text-charcoal transition-colors cursor-pointer"
          >
            View All Pieces
          </button>
        </div>
      )}

      {/* Details Modal */}
      <ProductModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </div>
  );
}

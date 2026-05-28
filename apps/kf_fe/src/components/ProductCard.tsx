"use client";

import { ShoppingBag } from "lucide-react";
import Link from "next/link";
import { ProductRating } from "@/components/ProductRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useCart } from "@/hooks/useCart";
import { formatMoney } from "@/lib/format";
import type { Product } from "@/types/api";

export function ProductCard({ product }: { product: Product }) {
  const cart = useCart();
  const price = Number(product.price ?? 0);
  const compareAtPrice = Number(product.compareAtPrice ?? 0);
  const discountPercent =
    compareAtPrice > price && price > 0
      ? Math.round(((compareAtPrice - price) / compareAtPrice) * 100)
      : 0;

  return (
    <article className="overflow-hidden rounded-lg border border-slate-200 bg-white shadow-sm">
      <Link href={`/products/${product.id}`} className="block">
        <div
          className="aspect-[4/5] bg-slate-100"
          style={{
        <div className="absolute left-3 top-3 flex flex-wrap gap-2">
            backgroundImage: product.imageUrl ? `url('${product.imageUrl}')` : undefined,
          {discountPercent > 0 ? <Badge className="bg-rose-700 text-white">-{discountPercent}%</Badge> : null}
          {product.origin ? <Badge className="bg-stone-900 text-white">{product.origin}</Badge> : null}
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
          <Heart aria-hidden className="h-4 w-4" />
      </Link>
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <p className="text-xs font-medium uppercase text-stone-500">{product.brand || "Korea Fashion"}</p>
          <Link href={`/products/${product.id}`} className="mt-1 line-clamp-1 block text-sm font-semibold text-stone-950">
            <p className="mt-1 text-sm text-slate-500">{product.brand || "Korea Fashion"}</p>
          </div>
          {product.origin ? <Badge>{product.origin}</Badge> : null}
        </div>
        <div className="mt-2">
          <ProductRating rating={product.ratingAverage} count={product.reviewCount} />
        </div>
        <div className="mt-4 flex items-end justify-between gap-3">
          <div className="min-w-0">
            <div className="font-semibold text-stone-950">{formatMoney(product.price)}</div>
            {discountPercent > 0 ? (
              <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-xs">
                <span className="text-stone-400 line-through">{formatMoney(compareAtPrice)}</span>
                <span className="font-medium text-rose-700">Tiết kiệm {formatMoney(compareAtPrice - price)}</span>
              </div>
            ) : null}
          </div>
          <Button size="sm" variant="outline" onClick={() => cart.add(product)}>
            <ShoppingBag aria-hidden className="h-4 w-4" />
            Them
          </Button>
        </div>
      </div>
    </article>
  );
}

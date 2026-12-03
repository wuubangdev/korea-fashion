"use client";

import { ShoppingBag } from "lucide-react";
import { ProductRating } from "@/components/ProductRating";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/hooks/useCart";
import { formatMoney } from "@/lib/format";
import type { Product } from "@/types/api";

export function ProductInfoPanel({ product }: { product: Product }) {
  const cart = useCart();

  return (
    <Card className="h-full min-w-0 shadow-none">
      <CardContent className="p-5 sm:p-6 lg:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase text-rose-700">{product.brand || "Korea Fashion"}</p>
            <h1 className="mt-2 text-2xl font-semibold tracking-normal">{product.name}</h1>
            <div className="mt-3">
              <ProductRating rating={product.ratingAverage} count={product.reviewCount} size="md" />
            </div>
          </div>
          {product.origin ? <Badge>{product.origin}</Badge> : null}
        </div>
        <div className="mt-4 text-2xl font-semibold">{formatMoney(product.price)}</div>
        <p className="mt-3 text-sm leading-6 text-stone-600">
          {product.description || "Sản phẩm thời trang Hàn Quốc."}
        </p>

        <div className="mt-6 grid gap-3 text-sm text-slate-600">
          <div className="rounded-md bg-slate-50 p-3">
            Chất liệu mềm, phù hợp mặc hằng ngày.
          </div>
          <div className="rounded-md bg-slate-50 p-3">
            Hỗ trợ đổi size nếu sản phẩm còn tag.
          </div>
        </div>
        <Button className="mt-5 h-10 w-full" onClick={() => cart.add(product)}>
          <ShoppingBag className="h-4 w-4" />
          Thêm vào giỏ
        </Button>
      </CardContent>
    </Card>
  );
}

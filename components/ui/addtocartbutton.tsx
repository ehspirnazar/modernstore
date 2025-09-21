/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Button } from "@/components/ui/button";
import { useCartStore } from "@/lib/cart-store";

export function AddToCartButton({ product }: { product: any }) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <Button className='w-full' onClick={() => addToCart(product)}>
      Add to Cart
    </Button>
  );
}

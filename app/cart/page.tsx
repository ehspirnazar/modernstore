"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { useCartStore } from "@/lib/cart-store";
import Image from "next/image";
import Link from "next/link";

export default function CartPage() {
  const { increaseQuantity, decreaseQuantity, removeFromCart, clearCart } =
    useCartStore();
  const items = useCartStore((state) => state.items);
  const totalPrice = items.reduce((acc, i) => acc + i.price * i.quantity, 0);

  if (items.length === 0) {
    return (
      <div className="mt-10 flex flex-col items-center justify-center">
        <p className="text-lg text-muted-foreground">Your cart is empty 🛒</p>
        <Button className="mt-4" asChild>
          <Link href="/shop">Go Shopping</Link>
        </Button>
      </div>
    );
  }

  return (
    <main className="max-w-5xl mx-auto mt-10 p-4 md:p-6 space-y-8">
      <h1 className="text-2xl font-bold">Your Cart</h1>

      {/* Cart Items */}
      <div className="space-y-4">
        {items.map((item) => (
          <Card key={item.id}>
            <CardContent className="flex items-center justify-between gap-4 p-4">
              {/* Product Info */}
              <div className="flex items-center gap-4">
                <Image
                  width={100}
                  height={100}
                  src={item.image}
                  alt={item.title}
                  className="size-24 object-contain rounded-md border bg-white"
                />
                <div>
                  <h2 className="font-semibold line-clamp-1">{item.title}</h2>
                  <p className="text-sm text-muted-foreground">
                    ${item.price.toFixed(2)}
                  </p>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2 mt-2">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      -
                    </Button>
                    <span className="px-2">{item.quantity}</span>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => increaseQuantity(item.id)}
                    >
                      +
                    </Button>
                  </div>
                </div>
              </div>

              {/* Remove Button */}
              <Button
                variant="destructive"
                size="sm"
                onClick={() => removeFromCart(item.id)}
              >
                Remove
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Checkout Section */}
      <Card className="border-t-2 shadow-md">
        <CardHeader>
          <h2 className="text-lg font-semibold">Order Summary</h2>
        </CardHeader>
        <CardContent className="space-y-2">
          <div className="flex justify-between text-sm">
            <span>Subtotal</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
          <div className="flex justify-between text-sm">
            <span>Shipping</span>
            <span className="text-muted-foreground">
              Calculated at checkout
            </span>
          </div>
          <Separator />
          <div className="flex justify-between font-bold text-base">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </CardContent>
        <CardFooter className="flex flex-col md:flex-row gap-3">
          <Button variant="outline" className="flex-1" onClick={clearCart}>
            Clear Cart
          </Button>
          <Button className="flex-1 bg-green-600 hover:bg-green-700">
            Proceed to Payment
          </Button>
        </CardFooter>
      </Card>
    </main>
  );
}

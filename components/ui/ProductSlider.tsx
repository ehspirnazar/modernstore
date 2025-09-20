"use client";

import { useRef } from "react";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
};

export function ProductSlider({
  title,
  products,
}: {
  title: string;
  products: Product[];
}) {
  const sliderRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!sliderRef.current) return;
    const amount = 260;
    sliderRef.current.scrollBy({
      left: dir === "left" ? -amount : amount,
      behavior: "smooth",
    });
  };

  return (
    <div className="w-full relative my-10">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-2xl font-bold">{title}</h2>
        {title === "Featured" ? (
          <Link href="/shop">
            <Button variant="link" size="sm">
              View all
            </Button>
          </Link>
        ) : (
          <Link href={`/shop?category=${title.toLowerCase()}`}>
            <Button variant="link" size="sm">
              View all
            </Button>
          </Link>
        )}
      </div>

      <Button
        variant="ghost"
        size="icon"
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 rounded-full bg-background shadow"
        onClick={() => scroll("left")}
      >
        <ChevronLeft className="h-5 w-5" />
      </Button>

      <Button
        variant="ghost"
        size="icon"
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 rounded-full bg-background shadow"
        onClick={() => scroll("right")}
      >
        <ChevronRight className="h-5 w-5" />
      </Button>

      <div
        ref={sliderRef}
        className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide scroll-smooth"
      >
        {products.map((p) => (
          <Card
            key={p.id}
            className="min-w-[220px] max-w-[220px] flex-shrink-0 overflow-hidden"
          >
            <Image
              src={p.image}
              alt={p.title}
              width={220}
              height={220}
              className="h-48 w-full object-contain rounded-xl p-2"
            />
            <CardContent className="p-4">
              <h3 className="font-semibold line-clamp-1">{p.title}</h3>
              <p className="text-sm text-muted-foreground">${p.price}</p>
            </CardContent>
            <CardFooter>
              <Button className="w-full">Add to Cart</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}

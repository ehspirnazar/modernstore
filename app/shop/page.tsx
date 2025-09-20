/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useEffect, useState } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { getProducts } from "@/lib/api";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import Image from "next/image";
import Link from "next/link";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
};
export default function ShopPage() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const [products, setProducts] = useState<Product[]>([]);
  const [search, setSearch] = useState(searchParams.get("q") || "");
  const [selectedCategories, setSelectedCategories] = useState<string[]>(
    searchParams.get("category")?.split(",") || []
  );
  const [priceRange, setPriceRange] = useState([
    Number(searchParams.get("min") || 0),
    Number(searchParams.get("max") || 200),
  ]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  const categories = Array.from(new Set(products.map((p) => p.category)));

  // Update URL whenever filters change
  useEffect(() => {
    const params = new URLSearchParams();

    if (search) params.set("q", search);
    if (selectedCategories.length > 0)
      params.set("category", selectedCategories.join(","));
    if (priceRange[0] > 0) params.set("min", String(priceRange[0]));
    if (priceRange[1] < 200) params.set("max", String(priceRange[1]));

    router.replace(`/shop?${params.toString()}`);
  }, [search, selectedCategories, priceRange, router]);

  const filtered = products.filter((p) => {
    const matchSearch = p.title.toLowerCase().includes(search.toLowerCase());
    const matchCategory =
      selectedCategories.length === 0 ||
      selectedCategories.includes(p.category);
    const matchPrice = p.price >= priceRange[0] && p.price <= priceRange[1];
    return matchSearch && matchCategory && matchPrice;
  });

  return (
    <main className="flex gap-8 p-6 max-w-[1920px] mx-auto">
      {/* Sidebar */}
      <aside className="w-64 space-y-6">
        <div>
          <Label htmlFor="search">Search</Label>
          <Input
            id="search"
            value={search}
            onChange={(e: any) => setSearch(e.target.value)}
            placeholder="Search products..."
            className="mt-2"
          />
        </div>

        <div>
          <h3 className="font-semibold mb-2">Categories</h3>
          <div className="space-y-2">
            {categories.map((cat) => (
              <label key={cat} className="flex items-center gap-2">
                <Checkbox
                  checked={selectedCategories.includes(cat)}
                  onCheckedChange={(checked: any) => {
                    setSelectedCategories((prev) =>
                      checked ? [...prev, cat] : prev.filter((c) => c !== cat)
                    );
                  }}
                />
                <span className="text-sm">{cat}</span>
              </label>
            ))}
          </div>
        </div>

        <div>
          <h3 className="font-semibold mb-2">Price</h3>
          <Slider
            value={priceRange}
            min={0}
            max={200}
            step={5}
            onValueChange={setPriceRange}
          />
          <div className="flex justify-between text-sm mt-2">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
      </aside>

      {/* Product Grid */}
      <section className="flex-1 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {filtered.map((p) => (
          <Link key={p.id} href={`/shop/${p.id}`}>
            <Card className="overflow-hidden cursor-pointer hover:shadow-lg transition">
              <Image
                width={220}
                height={220}
                src={p.image}
                alt={p.title}
                className="h-48 w-full object-contain p-4"
              />
              <CardContent className="p-4">
                <h3 className="font-semibold line-clamp-1">{p.title}</h3>
                <p className="text-sm text-muted-foreground">${p.price}</p>
              </CardContent>
              <CardFooter>
                <Button className="w-full">View Details</Button>
              </CardFooter>
            </Card>
          </Link>
        ))}
      </section>
    </main>
  );
}

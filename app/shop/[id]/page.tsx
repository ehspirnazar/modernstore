import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import type { Metadata } from "next";
import { AddToCartButton } from "@/components/ui/addtocartbutton";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  description: string;
};

async function getProduct(id: string): Promise<Product> {
  const res = await fetch(`https://fakestoreapi.com/products/${id}`, {
    cache: "force-cache",
  });
  if (!res.ok) throw new Error("Product not found");
  return res.json();
}
export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  try {
    const product = await getProduct(params.id);
    return {
      title: `EStore - ${product.title}`,
      description: `EStore - ${product.description}`,
    };
  } catch {
    return {
      title: "EStore - Product",
      description: "EStore - Product",
    };
  }
}

export default async function ProductPage({
  params,
}: {
  params: { id: string };
}) {
  const product = await getProduct(params.id);

  return (
    <main className="max-w-5xl mx-auto p-6 flex flex-col md:flex-row gap-8">
      {/* Product Image */}
      <div className="flex-1 flex justify-center items-center">
        <Image
          src={product.image}
          alt={product.title}
          width={400}
          height={400}
          className="object-contain"
        />
      </div>

      {/* Product Info */}
      <div className="flex-1 space-y-6">
        <h1 className="text-2xl font-bold">{product.title}</h1>
        <p className="text-muted-foreground">{product.category}</p>
        <p className="text-lg font-semibold">${product.price}</p>
        <Card className="p-4">
          <CardContent>
            <p>{product.description}</p>
          </CardContent>
          <CardFooter>
            <AddToCartButton product={product} />
          </CardFooter>
        </Card>
      </div>
    </main>
  );
}

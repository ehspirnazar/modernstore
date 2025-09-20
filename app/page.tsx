/* eslint-disable @typescript-eslint/no-explicit-any */
import { getProducts } from "@/lib/api";
import { ProductSlider } from "@/components/ui/ProductSlider";
import { Carousel } from "@/components/ui/carousel";
import { Footer } from "@/components/Footer";

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="">
      <Carousel slides={["/banner1.jpg", "/banner2.jpg", "/banner3.jpg"]} />

      <div className="p-7 max-w-[1920px] mx-auto">
        <ProductSlider title="Featured" products={products.slice(0, 10)} />
        <ProductSlider
          title="Electronics"
          products={products.filter((p: any) => p.category === "electronics")}
        />
        <ProductSlider
          title="Men's Clothing"
          products={products.filter(
            (p: any) => p.category === "men's clothing"
          )}
        />
        <ProductSlider
          title="Women's Clothing"
          products={products.filter(
            (p: any) => p.category === "women's clothing"
          )}
        />
      </div>
      <Footer/>
    </main>
  );
}

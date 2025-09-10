import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { products } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images.json";
import Image from "next/image";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Products | SS TechFarming',
  description: 'Explore our range of agricultural products including compost, mushroom spawn, seeds, and more.',
};

export default function ProductsPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            Our Agricultural Products
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We provide high-quality supplies to ensure your farm thrives. Explore our selection of essential products designed for growth and sustainability.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const image = PlaceHolderImages.find(p => p.id === product.imageId);
            return (
              <Card key={product.id} className="flex flex-col overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-xl group">
                {image && (
                   <div className="relative w-full h-56 overflow-hidden">
                    <Image
                      src={image.imageUrl}
                      alt={product.name}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                      data-ai-hint={image.imageHint}
                    />
                   </div>
                )}
                <div className="flex flex-col flex-grow">
                  <CardHeader>
                    <CardTitle>{product.name}</CardTitle>
                  </CardHeader>
                  <CardContent className="flex-grow">
                    <p className="text-muted-foreground">{product.description}</p>
                  </CardContent>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { products, services } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images.json";
import { ArrowRight, BrainCircuit, Leaf, Tractor, Users } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const featuredProducts = products.slice(0, 3);
  const featuredServices = services.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[60vh] md:h-[70vh] text-white">
        {heroImage && (
             <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover"
                priority
                data-ai-hint={heroImage.imageHint}
            />
        )}
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative container mx-auto flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="text-4xl md:text-6xl font-headline font-bold !text-white drop-shadow-lg">
            Cultivating the Future of Agriculture
          </h1>
          <p className="mt-4 max-w-2xl text-lg md:text-xl !text-gray-200 drop-shadow-md">
            AgriAssist provides innovative products and cutting-edge tech solutions to empower farmers and grow a sustainable future.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="font-bold">
              <Link href="/products">Explore Products</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link href="/services">Discover Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-headline font-bold">Our Products</h2>
          <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
            From high-quality compost to premium seeds, we offer everything you need for a successful harvest.
          </p>
          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => {
              const image = PlaceHolderImages.find(p => p.id === product.imageId);
              return (
                <Card key={product.id} className="text-left overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-xl">
                  {image && (
                     <Image
                        src={image.imageUrl}
                        alt={product.name}
                        width={600}
                        height={400}
                        className="w-full h-48 object-cover"
                        data-ai-hint={image.imageHint}
                    />
                  )}
                  <CardHeader>
                    <CardTitle>{product.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{product.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <Button asChild className="mt-12 font-bold" size="lg">
            <Link href="/products">View All Products <ArrowRight className="ml-2" /></Link>
          </Button>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="py-16 md:py-24 bg-card">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Empowering Your Farm</h2>
            <p className="mt-2 text-muted-foreground max-w-2xl mx-auto">
                Our expert services are designed to modernize your operations and maximize your yield.
            </p>
            <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {featuredServices.map(service => (
                    <div key={service.id} className="flex flex-col items-center">
                        <div className="p-4 bg-accent/20 rounded-full">
                            <service.icon className="h-10 w-10 text-accent" />
                        </div>
                        <h3 className="mt-4 text-xl font-bold font-headline">{service.name}</h3>
                        <p className="mt-2 text-muted-foreground">{service.description}</p>
                    </div>
                ))}
            </div>
            <Button asChild className="mt-12 font-bold" size="lg">
              <Link href="/services">Learn More About Services <ArrowRight className="ml-2" /></Link>
            </Button>
        </div>
      </section>

      {/* AI Tool CTA Section */}
      <section className="py-16 md:py-24 bg-background">
        <div className="container mx-auto px-4">
            <Card className="bg-accent text-accent-foreground border-none shadow-xl">
                <div className="grid md:grid-cols-2 items-center">
                    <div className="p-8 md:p-12">
                        <h2 className="text-3xl md:text-4xl font-headline font-bold">Get Your Smart Crop Recommendation</h2>
                        <p className="mt-4 text-lg">
                            Leverage our AI-powered tool to discover the most suitable crops for your land based on location and soil data. Make data-driven decisions for a better yield.
                        </p>
                        <Button asChild size="lg" className="mt-6 bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold">
                            <Link href="/recommendations">
                                Get Started <BrainCircuit className="ml-2" />
                            </Link>
                        </Button>
                    </div>
                     <div className="hidden md:block h-full">
                        <Image 
                            src="https://picsum.photos/seed/ai-tool/800/600"
                            alt="AI Tool Illustration"
                            width={800}
                            height={600}
                            className="object-cover h-full w-full rounded-r-lg"
                            data-ai-hint="agriculture technology"
                        />
                    </div>
                </div>
            </Card>
        </div>
      </section>
    </div>
  );
}

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { products, services } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images.json";
import { ArrowRight, BrainCircuit } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'hero');
  const featuredProducts = products.slice(0, 3);
  const featuredServices = services.slice(0, 4);

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative w-full h-[70vh] md:h-[80vh] text-white">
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
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/30" />
        <div className="relative container mx-auto flex flex-col items-center justify-center h-full text-center px-4">
          <h1 className="text-5xl md:text-7xl font-headline font-bold !text-white drop-shadow-2xl animate-fade-in-down">
            The Future of Farming is Here.
          </h1>
          <p className="mt-6 max-w-3xl text-xl md:text-2xl !text-gray-200 drop-shadow-xl animate-fade-in-up">
            SS TechFarming delivers revolutionary solutions and AI-driven insights to elevate your farm's potential. It's not just farming, it's farming smarter.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button asChild size="lg" className="font-bold text-lg px-8 py-6">
              <Link href="/products">Explore Our Products</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="font-bold text-lg px-8 py-6">
              <Link href="/services">Discover Our Services</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl md:text-5xl font-headline font-bold">Innovative Products for Modern Agriculture</h2>
          <p className="mt-4 text-muted-foreground text-lg max-w-3xl mx-auto">
            Engineered for growth and sustainability, our products provide the foundation for a thriving harvest.
          </p>
          <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => {
              const image = PlaceHolderImages.find(p => p.id === product.imageId);
              return (
                <Card key={product.id} className="text-left overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-2xl group">
                  {image && (
                     <div className="overflow-hidden">
                        <Image
                            src={image.imageUrl}
                            alt={product.name}
                            width={600}
                            height={400}
                            className="w-full h-56 object-cover group-hover:scale-105 transition-transform duration-500 ease-in-out"
                            data-ai-hint={image.imageHint}
                        />
                     </div>
                  )}
                  <CardHeader>
                    <CardTitle className="text-2xl">{product.name}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground text-base">{product.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
          <Button asChild className="mt-16 font-bold text-lg" size="lg">
            <Link href="/products">View All Products <ArrowRight className="ml-2" /></Link>
          </Button>
        </div>
      </section>
      
      {/* Services Section */}
      <section className="py-20 md:py-28 bg-card">
        <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl md:text-5xl font-headline font-bold">Services That Power Your Success</h2>
            <p className="mt-4 text-muted-foreground text-lg max-w-3xl mx-auto">
                We blend agronomic expertise with technological innovation to bring you services that drive efficiency and yield.
            </p>
            <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
                {featuredServices.map(service => (
                    <div key={service.id} className="flex flex-col items-center p-6 rounded-lg transition-all hover:bg-background">
                        <div className="p-5 bg-primary/10 rounded-full">
                            <service.icon className="h-12 w-12 text-primary" />
                        </div>
                        <h3 className="mt-5 text-2xl font-bold font-headline">{service.name}</h3>
                        <p className="mt-3 text-muted-foreground">{service.description}</p>
                    </div>
                ))}
            </div>
            <Button asChild className="mt-16 font-bold text-lg" size="lg">
              <Link href="/services">Learn More About Services <ArrowRight className="ml-2" /></Link>
            </Button>
        </div>
      </section>

      {/* AI Tool CTA Section */}
      <section className="py-20 md:py-28 bg-background">
        <div className="container mx-auto px-4">
            <Card className="bg-accent text-accent-foreground border-none shadow-2xl overflow-hidden">
                <div className="grid md:grid-cols-2 items-center">
                    <div className="p-10 md:p-16">
                        <h2 className="text-4xl md:text-5xl font-headline font-bold !text-white">Unlock Your Farm's Potential</h2>
                        <p className="mt-6 text-xl !text-gray-200">
                            Our AI-powered engine analyzes your unique farm data to provide precise crop recommendations. Stop guessing, start growing with data-driven confidence.
                        </p>
                        <Button asChild size="lg" className="mt-8 bg-primary-foreground text-primary hover:bg-primary-foreground/90 font-bold text-lg px-8 py-6">
                            <Link href="/recommendations">
                                Get Your AI Recommendation <BrainCircuit className="ml-2" />
                            </Link>
                        </Button>
                    </div>
                     <div className="hidden md:block h-full">
                        <Image 
                            src="https://picsum.photos/seed/ai-tool/800/600"
                            alt="AI Tool Illustration"
                            width={800}
                            height={600}
                            className="object-cover h-full w-full"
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

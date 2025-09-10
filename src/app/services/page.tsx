import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { services } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images.json";
import Image from "next/image";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Our Services | SS TechFarming',
  description: 'Discover our expert services including machinery, consultancy, agri-tech solutions, and training programs.',
};


export default function ServicesPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            Services to Empower Your Farm
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            From cutting-edge technology to expert guidance, our services are tailored to boost your productivity and success.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {services.map((service) => {
            const image = PlaceHolderImages.find(p => p.id === service.imageId);
            return (
              <Card key={service.id} className="flex flex-col md:flex-row overflow-hidden transform hover:-translate-y-2 transition-transform duration-300 ease-in-out shadow-lg hover:shadow-xl">
                {image && (
                  <div className="relative w-full md:w-1/3 h-56 md:h-auto flex-shrink-0">
                    <Image
                      src={image.imageUrl}
                      alt={service.name}
                      fill
                      className="object-cover"
                      data-ai-hint={image.imageHint}
                    />
                  </div>
                )}
                <div className="flex flex-col flex-grow p-6">
                  <div className="flex items-center gap-4">
                    <div className="p-2 bg-primary/20 rounded-full flex-shrink-0">
                        <service.icon className="h-8 w-8 text-primary" />
                    </div>
                    <CardTitle className="text-2xl">{service.name}</CardTitle>
                  </div>
                  <CardContent className="pt-4 px-0 flex-grow">
                    <p className="text-muted-foreground">{service.description}</p>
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

import { Card, CardContent } from "@/components/ui/card";
import { PlaceHolderImages } from "@/lib/placeholder-images.json";
import { Eye, Target, Users } from "lucide-react";
import Image from "next/image";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us | SS TechFarming',
  description: 'Learn about SS TechFarming\'s mission, vision, and the team dedicated to revolutionizing agriculture.',
};

export default function AboutPage() {
    const founderImage = PlaceHolderImages.find(p => p.id === 'founder');
    const aboutImage = PlaceHolderImages.find(p => p.id === 'about-us');

  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            Pioneering the Future of Sustainable Agriculture
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            SS TechFarming was founded on the belief that technology and tradition can work hand-in-hand to create a more prosperous and sustainable future for farmers everywhere.
          </p>
        </div>

        {aboutImage && (
            <div className="relative w-full h-96 mt-12 rounded-lg overflow-hidden shadow-xl">
                <Image
                    src={aboutImage.imageUrl}
                    alt={aboutImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={aboutImage.imageHint}
                />
            </div>
        )}

        <div className="mt-16 grid md:grid-cols-2 gap-12">
            <div>
                <h2 className="text-3xl font-bold font-headline">Our Story</h2>
                <p className="mt-4 text-muted-foreground leading-relaxed">
                    Born from a passion for agriculture and a vision for innovation, SS TechFarming started as a small initiative to help local farmers. We saw the challenges they faced—from unpredictable weather to outdated techniques—and knew that technology could provide powerful solutions. Today, we've grown into a trusted partner for farms of all sizes, offering a comprehensive suite of products and services that blend deep-rooted agricultural knowledge with cutting-edge technology.
                </p>
            </div>
            <div className="space-y-8">
                <Card>
                    <CardContent className="p-6 flex items-start gap-4">
                        <Target className="h-10 w-10 text-primary mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="text-xl font-bold">Our Mission</h3>
                            <p className="mt-2 text-muted-foreground">
                                To empower farmers with the tools, knowledge, and technology they need to increase productivity, improve sustainability, and secure their livelihoods for generations to come.
                            </p>
                        </div>
                    </CardContent>
                </Card>
                 <Card>
                    <CardContent className="p-6 flex items-start gap-4">
                        <Eye className="h-10 w-10 text-primary mt-1 flex-shrink-0" />
                        <div>
                            <h3 className="text-xl font-bold">Our Vision</h3>
                            <p className="mt-2 text-muted-foreground">
                                To be a global leader in agricultural technology, creating a world where every farm is smart, sustainable, and successful.
                            </p>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>

        <div className="mt-24 bg-card p-8 md:p-12 rounded-lg shadow-lg">
            <div className="grid md:grid-cols-3 gap-8 items-center">
                <div className="md:col-span-1 flex justify-center">
                    {founderImage && (
                        <Image
                            src={founderImage.imageUrl}
                            alt={founderImage.description}
                            width={200}
                            height={200}
                            className="rounded-full object-cover aspect-square border-4 border-primary"
                            data-ai-hint={founderImage.imageHint}
                        />
                    )}
                </div>
                <div className="md:col-span-2 text-center md:text-left">
                    <h2 className="text-3xl font-bold font-headline">Meet Our Founder</h2>
                    <p className="mt-4 text-muted-foreground leading-relaxed">
                        Our founder, a visionary with deep roots in farming and a passion for technology, established SS TechFarming to bridge the gap between traditional agriculture and modern innovation. With years of hands-on experience and a drive to solve real-world problems, they lead our team with a commitment to integrity, excellence, and the success of our farming community.
                    </p>
                </div>
            </div>
        </div>
      </div>
    </div>
  );
}

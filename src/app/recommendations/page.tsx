import CropRecommender from "@/components/CropRecommender";
import { BrainCircuit } from "lucide-react";
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Crop Recommendation Tool | SS TechFarming',
  description: 'Get AI-powered crop recommendations based on your location and soil data to optimize your yield.',
};

export default function RecommendationsPage() {
  return (
    <div className="bg-background">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center justify-center p-3 bg-primary/20 rounded-full mb-4">
            <BrainCircuit className="h-10 w-10 text-primary" />
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-headline">
            AI-Powered Crop Recommender
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Fill in the details about your farm's location and soil conditions below. Our advanced AI will analyze the data and provide you with tailored crop recommendations and optimal farming practices to maximize your harvest.
          </p>
        </div>

        <div className="mt-12 max-w-4xl mx-auto">
            <CropRecommender />
        </div>
      </div>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { recommendCrops } from '@/ai/flows/crop-recommendation.flow';
import type { CropRecommendationOutput } from '@/ai/flows/crop-recommendation.flow';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Loader2, Trees, Recycle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const formSchema = z.object({
  location: z.string().min(2, { message: 'Location must be at least 2 characters.' }),
  soilData: z.string().min(10, { message: 'Soil data must be at least 10 characters.' }),
});

export default function CropRecommender() {
  const [recommendation, setRecommendation] = useState<CropRecommendationOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      location: '',
      soilData: '',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setRecommendation(null);
    try {
      const result = await recommendCrops(values);
      setRecommendation(result);
    } catch (error) {
      console.error('Error getting recommendation:', error);
      toast({
        title: 'An error occurred',
        description: 'Failed to get crop recommendation. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <Card className="shadow-xl">
      <CardHeader>
        <CardTitle>Enter Farm Details</CardTitle>
        <CardDescription>Provide the necessary information to get your personalized recommendation.</CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
            <FormField
              control={form.control}
              name="location"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Geographical Location</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Punjab, India" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="soilData"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Soil Data</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., pH: 6.5, Nitrogen: low, Phosphorus: medium, Potassium: high, Sandy Loam"
                      className="resize-none"
                      rows={5}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <Button type="submit" disabled={isLoading}>
              {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isLoading ? 'Analyzing...' : 'Get Recommendation'}
            </Button>
          </form>
        </Form>

        {recommendation && (
          <div className="mt-12 space-y-8">
             <Alert>
              <AlertTitle className="text-xl font-bold">Your Personalized Recommendation</AlertTitle>
              <AlertDescription>
                Based on the data you provided, here are our AI-powered suggestions.
              </AlertDescription>
            </Alert>
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Trees className="text-primary" /> Recommended Crops
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-wrap">{recommendation.recommendedCrops}</p>
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Recycle className="text-primary" /> Farming Practices
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-wrap">{recommendation.farmingPractices}</p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

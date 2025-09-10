'use server';
/**
 * @fileOverview A crop recommendation AI agent based on location and soil data.
 *
 * - recommendCrops - A function that recommends crops based on location and soil data.
 * - CropRecommendationInput - The input type for the recommendCrops function.
 * - CropRecommendationOutput - The return type for the recommendCrops function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CropRecommendationInputSchema = z.object({
  location: z.string().describe('The geographical location of the farm.'),
  soilData: z.string().describe('The soil data including pH, nutrients, etc.'),
});
export type CropRecommendationInput = z.infer<typeof CropRecommendationInputSchema>;

const CropRecommendationOutputSchema = z.object({
  recommendedCrops: z.string().describe('The recommended crops for the given location and soil data.'),
  farmingPractices: z.string().describe('The recommended farming practices for the recommended crops.'),
});
export type CropRecommendationOutput = z.infer<typeof CropRecommendationOutputSchema>;

export async function recommendCrops(input: CropRecommendationInput): Promise<CropRecommendationOutput> {
  return recommendCropsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'cropRecommendationPrompt',
  input: {schema: CropRecommendationInputSchema},
  output: {schema: CropRecommendationOutputSchema},
  prompt: `You are an expert agricultural advisor. Based on the location and soil data provided, recommend suitable crops and farming practices to optimize yield.

Location: {{{location}}}
Soil Data: {{{soilData}}}

Provide a list of recommended crops and farming practices appropriate for the crops and conditions. Be as specific as possible.
`,
});

const recommendCropsFlow = ai.defineFlow(
  {
    name: 'recommendCropsFlow',
    inputSchema: CropRecommendationInputSchema,
    outputSchema: CropRecommendationOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';
/**
 * @fileOverview An AI assistant that generates customizable Kerala tour itineraries.
 *
 * - generateCustomKeralaItinerary - A function that handles the itinerary generation process.
 * - GenerateCustomKeralaItineraryInput - The input type for the generateCustomKeralaItinerary function.
 * - GenerateCustomKeralaItineraryOutput - The return type for the generateCustomKeralaItinerary function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const GenerateCustomKeralaItineraryInputSchema = z.object({
  durationDays: z
    .number()
    .int()
    .min(1)
    .describe('The desired duration of the itinerary in days.'),
  interests: z
    .array(z.string())
    .describe(
      'A list of client interests, e.g., "Ayurveda", "culture", "wildlife", "beaches", "backwaters", "hill stations", "adventure".'
    ),
  budget: z
    .enum(['economy', 'mid-range', 'luxury'])
    .describe('Client budget preference: economy, mid-range, or luxury.'),
  clientNotes: z
    .string()
    .optional()
    .describe('Any specific requests or notes from the client.'),
});
export type GenerateCustomKeralaItineraryInput = z.infer<
  typeof GenerateCustomKeralaItineraryInputSchema
>;

const GenerateCustomKeralaItineraryOutputSchema = z.object({
  itineraryTitle: z.string().describe('A catchy title for the Kerala itinerary.'),
  itineraryDescription: z.string().describe('A brief overview of the itinerary.'),
  days: z
    .array(
      z.object({
        dayNumber: z.number().int().min(1),
        location: z.string().describe('The primary location for the day.'),
        activities: z.array(z.string()).describe('List of activities planned for the day.'),
        accommodation: z
          .string()
          .describe(
            'Type of accommodation for the night, e.g., "3-star hotel", "houseboat", "luxury resort".'
          ),
        meals: z
          .array(z.string())
          .describe('Meals included for the day, e.g., "Breakfast", "Lunch", "Dinner".'),
      })
    )
    .describe('A detailed daily breakdown of the itinerary.'),
  notes: z
    .string()
    .optional()
    .describe('Any additional notes or customization suggestions for the travel agent.'),
});
export type GenerateCustomKeralaItineraryOutput = z.infer<
  typeof GenerateCustomKeralaItineraryOutputSchema
>;

export async function generateCustomKeralaItinerary(
  input: GenerateCustomKeralaItineraryInput
): Promise<GenerateCustomKeralaItineraryOutput> {
  return generateCustomKeralaItineraryFlow(input);
}

const prompt = ai.definePrompt({
  name: 'generateCustomKeralaItineraryPrompt',
  input: { schema: GenerateCustomKeralaItineraryInputSchema },
  output: { schema: GenerateCustomKeralaItineraryOutputSchema },
  prompt: `You are an expert travel agent specializing in creating bespoke itineraries for Kerala, India. Your task is to generate a detailed, customizable Kerala tour plan for a client based on their preferences.

Output the itinerary in JSON format according to the provided schema. Ensure the itinerary is realistic, engaging, and caters to the client's specified duration, interests, and budget.

Client Preferences:
Duration: {{{durationDays}}} days
Interests: {{#each interests}}{{#if @first}}{{{this}}}{{#else}}, {{{this}}}{{/if}}{{/each}}
Budget: {{{budget}}}
{{#if clientNotes}}Additional Notes: {{{clientNotes}}}{{/if}}

Kerala is known for its backwaters, beaches, hill stations like Munnar, wildlife, and cultural experiences. Tailor the itinerary to highlight these features based on the client's interests and budget, suggesting appropriate accommodations and activities.

`,
});

const generateCustomKeralaItineraryFlow = ai.defineFlow(
  {
    name: 'generateCustomKeralaItineraryFlow',
    inputSchema: GenerateCustomKeralaItineraryInputSchema,
    outputSchema: GenerateCustomKeralaItineraryOutputSchema,
  },
  async (input) => {
    const { output } = await prompt(input);
    return output!;
  }
);

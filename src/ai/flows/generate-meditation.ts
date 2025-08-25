'use server';
/**
 * @fileOverview A flow that generates a guided meditation script.
 *
 * - generateMeditation - A function that handles the meditation generation process.
 * - GenerateMeditationInput - The input type for the generateMeditation function.
 * - GenerateMeditationOutput - The return type for the generateMeditation function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateMeditationInputSchema = z.object({
  topic: z
    .string()
    .describe('The topic for the guided meditation (e.g., "reduce anxiety").'),
});
export type GenerateMeditationInput = z.infer<
  typeof GenerateMeditationInputSchema
>;

const GenerateMeditationOutputSchema = z.object({
  script: z.string().describe('The generated meditation script.'),
});
export type GenerateMeditationOutput = z.infer<
  typeof GenerateMeditationOutputSchema
>;

export async function generateMeditation(
  input: GenerateMeditationInput
): Promise<GenerateMeditationOutput> {
  return generateMeditationFlow(input);
}

const scriptPrompt = ai.definePrompt({
  name: 'generateMeditationScriptPrompt',
  input: {schema: GenerateMeditationInputSchema},
  output: {schema: GenerateMeditationOutputSchema},
  prompt: `You are a mindfulness and meditation expert. Write a short, calming guided meditation script about the following topic: {{{topic}}}.

  The script should be about 200-300 words. Start directly with the meditation, without any introductory phrases like "Here is a meditation on..." or "Welcome...".

  Use gentle language, include pauses, and guide the listener to focus on their breath and body sensations.
  `,
});

const generateMeditationFlow = ai.defineFlow(
  {
    name: 'generateMeditationFlow',
    inputSchema: GenerateMeditationInputSchema,
    outputSchema: GenerateMeditationOutputSchema,
  },
  async input => {
    const {output} = await scriptPrompt(input);
    if (!output) {
      throw new Error('Failed to generate meditation script.');
    }
    return output;
  }
);

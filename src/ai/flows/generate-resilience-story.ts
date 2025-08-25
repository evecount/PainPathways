'use server';
/**
 * @fileOverview A flow that generates a short story about resilience.
 *
 * - generateResilienceStory - A function that handles the story generation process.
 * - GenerateResilienceStoryOutput - The return type for the generateResilienceStory function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const GenerateResilienceStoryOutputSchema = z.object({
  story: z.string().describe('The generated short story about resilience.'),
});
export type GenerateResilienceStoryOutput = z.infer<
  typeof GenerateResilienceStoryOutputSchema
>;

export async function generateResilienceStory(): Promise<GenerateResilienceStoryOutput> {
  return generateResilienceStoryFlow({});
}

const storyPrompt = ai.definePrompt({
  name: 'generateResilienceStoryPrompt',
  output: {schema: GenerateResilienceStoryOutputSchema},
  prompt: `You are a master storyteller. Write a short, uplifting story (about 200-300 words) about resilience.

The story should be about overcoming adversity and finding strength within. It should be inspiring and leave the reader with a sense of hope.

Focus on a central character and their journey. Use vivid imagery and metaphors related to nature, like a lone tree on a windswept cliff or a river carving its path through rock.

Start the story directly, without any introductory phrases.
  `,
});

const generateResilienceStoryFlow = ai.defineFlow(
  {
    name: 'generateResilienceStoryFlow',
    inputSchema: z.object({}),
    outputSchema: GenerateResilienceStoryOutputSchema,
  },
  async () => {
    const {output} = await storyPrompt({});
    if (!output) {
      throw new Error('Failed to generate resilience story.');
    }
    return output;
  }
);

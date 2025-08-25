'use server';
/**
 * @fileOverview A flow that uses a guided questionnaire to personalize coping strategies.
 *
 * - personalizeCopingStrategy - A function that handles the personalization of coping strategies.
 * - PersonalizeCopingStrategyInput - The input type for the personalizeCopingStrategy function.
 * - PersonalizeCopingStrategyOutput - The return type for the personalizeCopingStrategy function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizeCopingStrategyInputSchema = z.object({
  painExperience: z
    .string()
    .describe('Description of the users pain experience.'),
  currentMood: z.string().describe('The current mood of the user.'),
  relevantHistory: z.string().describe('Relevant medical and personal history of the user.'),
});
export type PersonalizeCopingStrategyInput = z.infer<
  typeof PersonalizeCopingStrategyInputSchema
>;

const PersonalizeCopingStrategyOutputSchema = z.object({
  copingStrategies: z
    .array(z.string())
    .describe('An array of personalized coping strategies for the user.'),
});
export type PersonalizeCopingStrategyOutput = z.infer<
  typeof PersonalizeCopingStrategyOutputSchema
>;

export async function personalizeCopingStrategy(
  input: PersonalizeCopingStrategyInput
): Promise<PersonalizeCopingStrategyOutput> {
  return personalizeCopingStrategyFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizeCopingStrategyPrompt',
  input: {schema: PersonalizeCopingStrategyInputSchema},
  output: {schema: PersonalizeCopingStrategyOutputSchema},
  prompt: `You are an AI assistant designed to provide personalized coping strategies for users experiencing pain.

  Based on the user's input regarding their pain experience, current mood, and relevant history, suggest an array of coping strategies tailored to their specific needs.

  Pain Experience: {{{painExperience}}}
  Current Mood: {{{currentMood}}}
  Relevant History: {{{relevantHistory}}}

  Provide an array of coping strategies that are practical, actionable, and relevant to the user's situation. Consider a variety of approaches, such as relaxation techniques, mindfulness exercises, physical activities, and cognitive strategies.
  `,
});

const personalizeCopingStrategyFlow = ai.defineFlow(
  {
    name: 'personalizeCopingStrategyFlow',
    inputSchema: PersonalizeCopingStrategyInputSchema,
    outputSchema: PersonalizeCopingStrategyOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

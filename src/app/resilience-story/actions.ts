'use server';

import {
  generateResilienceStory,
  GenerateResilienceStoryOutput,
} from '@/ai/flows/generate-resilience-story';

export async function generateResilienceStoryAction(): Promise<{
  story?: GenerateResilienceStoryOutput;
  error?: string;
}> {
  try {
    const result = await generateResilienceStory();
    return { story: result };
  } catch (e) {
    console.error(e);
    const errorMessage =
      e instanceof Error ? e.message : 'An unknown error occurred.';
    return {
      error: `There was an error generating your story: ${errorMessage}`,
    };
  }
}

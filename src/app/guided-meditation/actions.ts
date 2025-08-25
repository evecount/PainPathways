"use server";

import {
  generateMeditation,
  GenerateMeditationInput,
  GenerateMeditationOutput,
} from "@/ai/flows/generate-meditation";

export async function generateMeditationAction(
  input: GenerateMeditationInput
): Promise<{ meditation?: GenerateMeditationOutput; error?: string }> {
  try {
    const result = await generateMeditation(input);
    return { meditation: result };
  } catch (e) {
    console.error(e);
    const errorMessage = e instanceof Error ? e.message : "An unknown error occurred.";
    return {
      error: `There was an error generating your meditation: ${errorMessage}`,
    };
  }
}

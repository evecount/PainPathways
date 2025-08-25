"use server";

import {
  personalizeCopingStrategy,
  PersonalizeCopingStrategyInput,
} from "@/ai/flows/personalize-coping-strategy";
import { z } from "zod";

export const copingStrategySchema = z.object({
  painExperience: z
    .string()
    .min(20, { message: "Please describe your pain in at least 20 characters." }),
  currentMood: z.string({ required_error: "Please select your current mood." }),
  relevantHistory: z
    .string()
    .min(20, {
      message: "Please provide at least 20 characters of relevant history.",
    }),
});

export async function getCopingStrategies(
  input: z.infer<typeof copingStrategySchema>
): Promise<{ strategies?: string; error?: string }> {
  const validated = copingStrategySchema.safeParse(input);
  if (!validated.success) {
    const errorMessages = validated.error.flatten().fieldErrors;
    const firstError = Object.values(errorMessages).flat()[0] || 'Invalid input.';
    return { error: firstError };
  }

  try {
    const result = await personalizeCopingStrategy(
      validated.data as PersonalizeCopingStrategyInput
    );
    return { strategies: result.copingStrategies };
  } catch (e) {
    console.error(e);
    return {
      error:
        "There was an error generating your coping strategies. Please try again later.",
    };
  }
}

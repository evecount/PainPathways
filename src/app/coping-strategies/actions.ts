"use server";

import {
  personalizeCopingStrategy,
  PersonalizeCopingStrategyInput,
} from "@/ai/flows/personalize-coping-strategy";

// The Zod schema is now defined in the client component.
// This file only handles the server action.

export async function getCopingStrategies(
  input: PersonalizeCopingStrategyInput
): Promise<{ strategies?: string[]; error?: string }> {
  // Since validation is now done on the client with react-hook-form,
  // we can directly call the AI flow.
  // You might want to add server-side validation here as an extra layer of security.
  try {
    const result = await personalizeCopingStrategy(input);
    return { strategies: result.copingStrategies };
  } catch (e) {
    console.error(e);
    return {
      error:
        "There was an error generating your coping strategies. Please try again later.",
    };
  }
}

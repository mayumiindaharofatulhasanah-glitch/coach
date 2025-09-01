"use server";

import { suggestOptimalSubstitutions, type SuggestOptimalSubstitutionsInput } from '@/ai/flows/suggest-optimal-substitutions';

export async function getSubstitutionSuggestions(input: SuggestOptimalSubstitutionsInput) {
  try {
    const result = await suggestOptimalSubstitutions(input);
    if (!result || !result.substitutionSuggestions) {
        return { success: false, error: 'AI did not return any suggestions.' };
    }
    return { success: true, data: result };
  } catch (error) {
    console.error('Error getting substitution suggestions:', error);
    const errorMessage = error instanceof Error ? error.message : 'An unknown error occurred.';
    return { success: false, error: `Failed to get suggestions: ${errorMessage}` };
  }
}

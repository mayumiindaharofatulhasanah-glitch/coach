'use server';
/**
 * @fileOverview This file defines a Genkit flow for suggesting optimal substitutions in a football team management application.
 *
 * The flow takes into account player stats, fatigue levels, and the current match situation to provide informed substitution recommendations.
 *
 * @fileOverview
 * - `suggestOptimalSubstitutions` - A function that suggests optimal substitutions for a football team.
 * - `SuggestOptimalSubstitutionsInput` - The input type for the `suggestOptimalSubstitutions` function.
 * - `SuggestOptimalSubstitutionsOutput` - The output type for the `suggestOptimalSubstitutions` function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestOptimalSubstitutionsInputSchema = z.object({
  playerStats: z.array(
    z.object({
      playerName: z.string().describe('The name of the player.'),
      position: z.string().describe('The position of the player on the field.'),
      passCompletionRate: z.number().describe('The pass completion rate of the player.'),
      tackles: z.number().describe('The number of tackles made by the player.'),
      distanceCovered: z.number().describe('The distance covered by the player in meters.'),
      energyLevel: z.number().describe('The current energy level of the player (0-100).'),
      onBench: z.boolean().describe('Boolean that represents if the player is on the bench'),
    })
  ).describe('An array of player statistics for the current team.'),
  matchSituation: z
    .string()
    .describe('A description of the current match situation, including score, time remaining, and any other relevant context.'),
});

export type SuggestOptimalSubstitutionsInput = z.infer<typeof SuggestOptimalSubstitutionsInputSchema>;

const SuggestOptimalSubstitutionsOutputSchema = z.object({
  substitutionSuggestions: z.array(
    z.object({
      playerOut: z.string().describe('The name of the player to be substituted out.'),
      playerIn: z.string().describe('The name of the player to be substituted in.'),
      reason: z.string().describe('The reasoning behind the suggested substitution.'),
    })
  ).describe('An array of suggested substitutions with reasons.'),
  tacticalAdvice: z.string().describe('Overall tactical advice to improve the team\'s performance.'),
});

export type SuggestOptimalSubstitutionsOutput = z.infer<typeof SuggestOptimalSubstitutionsOutputSchema>;

export async function suggestOptimalSubstitutions(
  input: SuggestOptimalSubstitutionsInput
): Promise<SuggestOptimalSubstitutionsOutput> {
  return suggestOptimalSubstitutionsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestOptimalSubstitutionsPrompt',
  input: {schema: SuggestOptimalSubstitutionsInputSchema},
  output: {schema: SuggestOptimalSubstitutionsOutputSchema},
  prompt: `You are an expert football (soccer) coach, and your job is to analyze the current team and match situation and suggest optimal substitutions and provide tactical advice.

  Consider the following player statistics:
  {{#each playerStats}}
    - {{playerName}} ({{position}}): Pass Completion Rate = {{passCompletionRate}}, Tackles = {{tackles}}, Distance Covered = {{distanceCovered}}m, Energy Level = {{energyLevel}}, on Bench = {{onBench}}
  {{/each}}

  Current Match Situation: {{matchSituation}}

  Based on this information, suggest the best substitutions to improve the team's performance.
  Explain the reasoning behind each substitution. Only sub players that are on the bench.
  Ensure that the suggested player that comes in is on the bench and that the player being subbed out is on the field.

  Also provide overall tactical advice to help win the match.
  Return the data as a JSON object.
  `,
});

const suggestOptimalSubstitutionsFlow = ai.defineFlow(
  {
    name: 'suggestOptimalSubstitutionsFlow',
    inputSchema: SuggestOptimalSubstitutionsInputSchema,
    outputSchema: SuggestOptimalSubstitutionsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

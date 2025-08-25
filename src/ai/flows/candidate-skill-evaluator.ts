'use server';

/**
 * @fileOverview A candidate skill evaluation AI agent.
 *
 * - compareCandidates - A function that compares the skills of two candidates.
 * - CompareCandidatesInput - The input type for the compareCandidates function.
 * - CompareCandidatesOutput - The return type for the compareCandidates function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const CompareCandidatesInputSchema = z.object({
  candidate1Profile: z
    .string()
    .describe('Profile of the first candidate.'),
  candidate2Profile: z
    .string()
    .describe('Profile of the second candidate.'),
});
export type CompareCandidatesInput = z.infer<typeof CompareCandidatesInputSchema>;

const CompareCandidatesOutputSchema = z.object({
  candidateComparison: z
    .string()
    .describe('A detailed comparison of the skills and experiences of the two candidates, highlighting their strengths and weaknesses for a given job opening.'),
});
export type CompareCandidatesOutput = z.infer<typeof CompareCandidatesOutputSchema>;

export async function compareCandidates(input: CompareCandidatesInput): Promise<CompareCandidatesOutput> {
  return compareCandidatesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'compareCandidatesPrompt',
  input: {schema: CompareCandidatesInputSchema},
  output: {schema: CompareCandidatesOutputSchema},
  prompt: `You are an expert recruiter specializing in comparing candidate skills.

You will use the candidate profiles to compare their skills and experiences.

Candidate 1 Profile: {{{candidate1Profile}}}
Candidate 2 Profile: {{{candidate2Profile}}}

Provide a detailed comparison of the skills and experiences of the two candidates, highlighting their strengths and weaknesses for a given job opening.
`,
});

const compareCandidatesFlow = ai.defineFlow(
  {
    name: 'compareCandidatesFlow',
    inputSchema: CompareCandidatesInputSchema,
    outputSchema: CompareCandidatesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

/**
 * @fileOverview Matches job posts and candidate profiles based on skills and experience.
 *
 * - jobCandidateMatcher - A function that analyzes a job post and candidate profiles.
 * - JobCandidateMatcherInput - The input type for the jobCandidateMatcher function.
 * - JobCandidateMatcherOutput - The return type for the jobCandidateMatcher function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobCandidateMatcherInputSchema = z.object({
  jobDescription: z.string().describe('The detailed description of the job opening.'),
  candidateProfiles: z.array(
    z.string().describe('A list of candidate profiles, each as a text string.')
  ).describe('The list of candidate profiles to analyze.'),
});
export type JobCandidateMatcherInput = z.infer<typeof JobCandidateMatcherInputSchema>;

const JobCandidateMatcherOutputSchema = z.array(
  z.object({
    candidateName: z.string().describe('The name of the candidate.'),
    matchScore: z.number().describe('A score indicating how well the candidate matches the job (0-100).'),
    rationale: z.string().describe('Explanation of why the candidate received the match score.'),
  })
).describe('A list of candidate match results, including their match score and rationale.');

export type JobCandidateMatcherOutput = z.infer<typeof JobCandidateMatcherOutputSchema>;

export async function jobCandidateMatcher(input: JobCandidateMatcherInput): Promise<JobCandidateMatcherOutput> {
  return jobCandidateMatcherFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobCandidateMatcherPrompt',
  input: {schema: JobCandidateMatcherInputSchema},
  output: {schema: JobCandidateMatcherOutputSchema},
  prompt: `You are an expert HR assistant who can find the best candidate for a particular job opening.

You will analyze the job post and compare each candidate profile in terms of skill set, experience, etc.

For each candidate, provide a match score (0-100) and a rationale for the score.

Job Description: {{{jobDescription}}}

Candidate Profiles:
{{#each candidateProfiles}}
- {{{this}}}
{{/each}}`,
});

const jobCandidateMatcherFlow = ai.defineFlow(
  {
    name: 'jobCandidateMatcherFlow',
    inputSchema: JobCandidateMatcherInputSchema,
    outputSchema: JobCandidateMatcherOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

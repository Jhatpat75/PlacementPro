'use server';

/**
 * @fileOverview Extracts skills from a candidate resume.
 *
 * - analyzeCandidateSkills - A function that extracts skills from a resume.
 * - AnalyzeCandidateSkillsInput - The input type for the analyzeCandidateSkills function.
 * - AnalyzeCandidateSkillsOutput - The return type for the analyzeCandidateSkills function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const AnalyzeCandidateSkillsInputSchema = z.object({
  resumeText: z
    .string()
    .describe('The full text of the candidate resume to extract skills from.'),
});
export type AnalyzeCandidateSkillsInput = z.infer<typeof AnalyzeCandidateSkillsInputSchema>;

const AnalyzeCandidateSkillsOutputSchema = z.object({
  skills: z.array(
    z.string().describe('A specific skill extracted from the candidate resume.')
  ).describe('A list of skills extracted from the candidate resume.'),
});
export type AnalyzeCandidateSkillsOutput = z.infer<typeof AnalyzeCandidateSkillsOutputSchema>;

export async function analyzeCandidateSkills(input: AnalyzeCandidateSkillsInput): Promise<AnalyzeCandidateSkillsOutput> {
  return analyzeCandidateSkillsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'analyzeCandidateSkillsPrompt',
  input: {schema: AnalyzeCandidateSkillsInputSchema},
  output: {schema: AnalyzeCandidateSkillsOutputSchema},
  prompt: `You are a professional recruiter. Extract the list of skills from the resume below.\n\nResume:\n{{resumeText}}`,
});

const analyzeCandidateSkillsFlow = ai.defineFlow(
  {
    name: 'analyzeCandidateSkillsFlow',
    inputSchema: AnalyzeCandidateSkillsInputSchema,
    outputSchema: AnalyzeCandidateSkillsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

/**
 * @fileOverview Automatically extracts skills from a job description.
 *
 * - jobSkillsExtractor - A function that handles the job skill extraction process.
 * - JobSkillsExtractorInput - The input type for the jobSkillsExtractor function.
 * - JobSkillsExtractorOutput - The return type for the jobSkillsExtractor function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobSkillsExtractorInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The full text of the job description to extract skills from.'),
});
export type JobSkillsExtractorInput = z.infer<typeof JobSkillsExtractorInputSchema>;

const JobSkillsExtractorOutputSchema = z.object({
  skills: z.array(
    z.string().describe('A specific skill extracted from the job description.')
  ).describe('A list of skills extracted from the job description.'),
});
export type JobSkillsExtractorOutput = z.infer<typeof JobSkillsExtractorOutputSchema>;

export async function jobSkillsExtractor(input: JobSkillsExtractorInput): Promise<JobSkillsExtractorOutput> {
  return jobSkillsExtractorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobSkillsExtractorPrompt',
  input: {schema: JobSkillsExtractorInputSchema},
  output: {schema: JobSkillsExtractorOutputSchema},
  prompt: `You are a professional recruiter. Extract the list of skills from the job description below.

Job Description:
{{jobDescription}}`,
});

const jobSkillsExtractorFlow = ai.defineFlow(
  {
    name: 'jobSkillsExtractorFlow',
    inputSchema: JobSkillsExtractorInputSchema,
    outputSchema: JobSkillsExtractorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

/**
 * @fileOverview Summarizes candidate applications to identify top candidates.
 * @param {ApplicationSummarizerInput} input - The input for summarizing applications.
 * @returns {Promise<ApplicationSummarizerOutput>} - A promise that resolves to the summarization output.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ApplicationSummarizerInputSchema = z.object({
  applications: z.array(
    z.object({
      candidateName: z.string().describe('The name of the candidate.'),
      applicationDetails: z.string().describe('Detailed information about the candidate application, including skills, experience, and qualifications.'),
    })
  ).describe('A list of candidate applications to summarize.'),
  jobDescription: z.string().describe('The detailed description of the job opening.'),
});

export type ApplicationSummarizerInput = z.infer<typeof ApplicationSummarizerInputSchema>;

const ApplicationSummarizerOutputSchema = z.object({
  summary: z.string().describe('A summary of the candidate applications, highlighting the top candidates and their qualifications for the job.'),
});

export type ApplicationSummarizerOutput = z.infer<typeof ApplicationSummarizerOutputSchema>;

export async function summarizeApplications(input: ApplicationSummarizerInput): Promise<ApplicationSummarizerOutput> {
  return applicationSummarizerFlow(input);
}

const prompt = ai.definePrompt({
  name: 'applicationSummarizerPrompt',
  input: {schema: ApplicationSummarizerInputSchema},
  output: {schema: ApplicationSummarizerOutputSchema},
  prompt: `You are an expert HR assistant who can summarize candidate applications to identify top candidates for a job opening.

You will analyze the job description and the candidate applications to provide a summary of the top candidates and their qualifications for the job.

Job Description: {{{jobDescription}}}

Candidate Applications:
{{#each applications}}
- Candidate Name: {{{this.candidateName}}}
  Application Details: {{{this.applicationDetails}}}
{{/each}}

Provide a summary of the candidate applications, highlighting the top candidates and their qualifications for the job.
`,
});

const applicationSummarizerFlow = ai.defineFlow(
  {
    name: 'applicationSummarizerFlow',
    inputSchema: ApplicationSummarizerInputSchema,
    outputSchema: ApplicationSummarizerOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

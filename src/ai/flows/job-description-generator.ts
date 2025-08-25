'use server';

/**
 * @fileOverview Generates job descriptions based on a title, salary, and company description.
 *
 * - jobDescriptionGenerator - A function that generates a job description.
 * - JobDescriptionGeneratorInput - The input type for the jobDescriptionGenerator function.
 * - JobDescriptionGeneratorOutput - The return type for the jobDescriptionGenerator function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobDescriptionGeneratorInputSchema = z.object({
  title: z.string().describe('The title of the job.'),
  salary: z.string().describe('The salary for the job.'),
  companyDescription: z.string().describe('A description of the company.'),
  requirements: z.array(z.string()).describe('A list of requirements for the job.'),
});
export type JobDescriptionGeneratorInput = z.infer<typeof JobDescriptionGeneratorInputSchema>;

const JobDescriptionGeneratorOutputSchema = z.object({
  jobDescription: z.string().describe('The generated job description.'),
});
export type JobDescriptionGeneratorOutput = z.infer<typeof JobDescriptionGeneratorOutputSchema>;

export async function jobDescriptionGenerator(input: JobDescriptionGeneratorInput): Promise<JobDescriptionGeneratorOutput> {
  return jobDescriptionGeneratorFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobDescriptionGeneratorPrompt',
  input: {schema: JobDescriptionGeneratorInputSchema},
  output: {schema: JobDescriptionGeneratorOutputSchema},
  prompt: `You are an expert at writing compelling job descriptions.

  Given the following job title, salary, company description, and requirements, generate a job description.

  Job Title: {{{title}}}
  Salary: {{{salary}}}
  Company Description: {{{companyDescription}}}
  Requirements:
  {{#each requirements}}
  - {{{this}}}
  {{/each}}
  `,
});

const jobDescriptionGeneratorFlow = ai.defineFlow(
  {
    name: 'jobDescriptionGeneratorFlow',
    inputSchema: JobDescriptionGeneratorInputSchema,
    outputSchema: JobDescriptionGeneratorOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

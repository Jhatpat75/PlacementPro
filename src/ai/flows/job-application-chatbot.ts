'use server';

/**
 * @fileOverview A chatbot that answers questions about a job posting.
 *
 * - jobApplicationChatbot - A function that handles the chatbot process.
 * - JobApplicationChatbotInput - The input type for the jobApplicationChatbot function.
 * - JobApplicationChatbotOutput - The return type for the jobApplicationChatbot function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const JobApplicationChatbotInputSchema = z.object({
  jobDescription: z
    .string()
    .describe('The full text of the job description to answer questions about.'),
  question: z.string().describe('The question the candidate is asking about the job description.'),
});
export type JobApplicationChatbotInput = z.infer<typeof JobApplicationChatbotInputSchema>;

const JobApplicationChatbotOutputSchema = z.object({
  answer: z
    .string()
    .describe('The answer to the candidate question about the job description.'),
});
export type JobApplicationChatbotOutput = z.infer<typeof JobApplicationChatbotOutputSchema>;

export async function jobApplicationChatbot(input: JobApplicationChatbotInput): Promise<JobApplicationChatbotOutput> {
  return jobApplicationChatbotFlow(input);
}

const prompt = ai.definePrompt({
  name: 'jobApplicationChatbotPrompt',
  input: {schema: JobApplicationChatbotInputSchema},
  output: {schema: JobApplicationChatbotOutputSchema},
  prompt: `You are a chatbot that answers questions about a job description.

  Job Description:
  {{jobDescription}}

  Question: {{question}}

  Answer:`, // Keep the answer short and to the point.
});

const jobApplicationChatbotFlow = ai.defineFlow(
  {
    name: 'jobApplicationChatbotFlow',
    inputSchema: JobApplicationChatbotInputSchema,
    outputSchema: JobApplicationChatbotOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

'use server';

/**
 * @fileOverview Personalizes broadcast messages to candidates based on their profile data.
 *
 * - personalizedBroadcast - A function that generates a personalized broadcast message.
 * - PersonalizedBroadcastInput - The input type for the personalizedBroadcast function.
 * - PersonalizedBroadcastOutput - The return type for the personalizedBroadcast function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PersonalizedBroadcastInputSchema = z.object({
  jobDescription: z.string().describe('The detailed description of the job opening.'),
  candidateProfile: z.string().describe('The candidate profile to personalize the message for.'),
  senderName: z.string().describe('The name of the sender.'),
});
export type PersonalizedBroadcastInput = z.infer<typeof PersonalizedBroadcastInputSchema>;

const PersonalizedBroadcastOutputSchema = z.object({
  personalizedMessage: z.string().describe('The personalized broadcast message for the candidate.'),
});
export type PersonalizedBroadcastOutput = z.infer<typeof PersonalizedBroadcastOutputSchema>;

export async function personalizedBroadcast(input: PersonalizedBroadcastInput): Promise<PersonalizedBroadcastOutput> {
  return personalizedBroadcastFlow(input);
}

const prompt = ai.definePrompt({
  name: 'personalizedBroadcastPrompt',
  input: {schema: PersonalizedBroadcastInputSchema},
  output: {schema: PersonalizedBroadcastOutputSchema},
  prompt: `You are an expert at crafting personalized job broadcast messages. Use the candidate's profile to tailor the message and increase the likelihood of a positive response.

Job Description: {{{jobDescription}}}
Candidate Profile: {{{candidateProfile}}}
Sender Name: {{{senderName}}}

Compose a personalized message that highlights the job's relevance to the candidate's skills and experience. The message should be professional and engaging.`,
});

const personalizedBroadcastFlow = ai.defineFlow(
  {
    name: 'personalizedBroadcastFlow',
    inputSchema: PersonalizedBroadcastInputSchema,
    outputSchema: PersonalizedBroadcastOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);

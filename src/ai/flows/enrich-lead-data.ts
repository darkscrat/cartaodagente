'use server';

/**
 * @fileOverview This file defines a Genkit flow to enrich lead data captured through a lead capture form.
 *
 * It uses an AI prompt to add additional information about the lead, providing deeper insights into each prospect.
 *
 * - enrichLeadData - A function that handles the lead data enrichment process.
 * - EnrichLeadDataInput - The input type for the enrichLeadData function.
 * - EnrichLeadDataOutput - The return type for the enrichLeadData function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const EnrichLeadDataInputSchema = z.object({
  name: z.string().describe('The name of the lead.'),
  email: z.string().email().describe('The email address of the lead.'),
  company: z.string().optional().describe('The company the lead works for, if available.'),
  jobTitle: z.string().optional().describe('The job title of the lead, if available.'),
});
export type EnrichLeadDataInput = z.infer<typeof EnrichLeadDataInputSchema>;

const EnrichLeadDataOutputSchema = z.object({
  summary: z.string().describe('A detailed summary of the lead, including their background, interests, and potential value to the company.'),
  suggestedActions: z.array(z.string()).describe('A list of suggested actions to take with this lead, such as sending a specific email or inviting them to a webinar.'),
});
export type EnrichLeadDataOutput = z.infer<typeof EnrichLeadDataOutputSchema>;

export async function enrichLeadData(input: EnrichLeadDataInput): Promise<EnrichLeadDataOutput> {
  return enrichLeadDataFlow(input);
}

const enrichLeadDataPrompt = ai.definePrompt({
  name: 'enrichLeadDataPrompt',
  input: {schema: EnrichLeadDataInputSchema},
  output: {schema: EnrichLeadDataOutputSchema},
  prompt: `You are an AI assistant tasked with enriching lead data to provide deeper insights.

  Given the following information about a lead, generate a detailed summary of the lead, including their background, interests, and potential value to the company. Also, suggest a list of actions to take with this lead.

  Lead Name: {{{name}}}
  Lead Email: {{{email}}}
  Company: {{{company}}}
  Job Title: {{{jobTitle}}}

  Summary:
  Suggested Actions:`, 
});

const enrichLeadDataFlow = ai.defineFlow(
  {
    name: 'enrichLeadDataFlow',
    inputSchema: EnrichLeadDataInputSchema,
    outputSchema: EnrichLeadDataOutputSchema,
  },
  async input => {
    const {output} = await enrichLeadDataPrompt(input);
    return output!;
  }
);

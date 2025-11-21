'use server';

/**
 * @fileOverview Summarizes audit logs based on a natural language query.
 *
 * - summarizeAuditLogs - A function that generates a summary report of notable actions in the audit logs using natural language queries.
 * - SummarizeAuditLogsInput - The input type for the summarizeAuditLogs function.
 * - SummarizeAuditLogsOutput - The return type for the summarizeAuditLogs function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SummarizeAuditLogsInputSchema = z.object({
  query: z.string().describe('A natural language query to filter and summarize the audit logs.'),
  organisationId: z.string().describe('The organization ID to filter logs for.'),
});
export type SummarizeAuditLogsInput = z.infer<typeof SummarizeAuditLogsInputSchema>;

const SummarizeAuditLogsOutputSchema = z.object({
  summary: z.string().describe('A summary report of notable actions in the audit logs based on the query.'),
});
export type SummarizeAuditLogsOutput = z.infer<typeof SummarizeAuditLogsOutputSchema>;

export async function summarizeAuditLogs(input: SummarizeAuditLogsInput): Promise<SummarizeAuditLogsOutput> {
  return summarizeAuditLogsFlow(input);
}

const summarizeAuditLogsPrompt = ai.definePrompt({
  name: 'summarizeAuditLogsPrompt',
  input: {schema: SummarizeAuditLogsInputSchema},
  output: {schema: SummarizeAuditLogsOutputSchema},
  prompt: `You are an expert at summarizing audit logs for compliance and monitoring purposes.

You will receive a natural language query and must use it to filter and summarize the audit logs.
Consider that all actions are related to organisation with ID {{{organisationId}}}.

Query: {{{query}}}
`,
});

const summarizeAuditLogsFlow = ai.defineFlow(
  {
    name: 'summarizeAuditLogsFlow',
    inputSchema: SummarizeAuditLogsInputSchema,
    outputSchema: SummarizeAuditLogsOutputSchema,
  },
  async input => {
    const {output} = await summarizeAuditLogsPrompt(input);
    return output!;
  }
);

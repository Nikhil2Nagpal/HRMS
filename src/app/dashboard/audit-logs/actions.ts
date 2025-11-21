'use server';

import { summarizeAuditLogs } from '@/ai/flows/summarize-audit-logs';
import { z } from 'zod';

const SummarizeSchema = z.object({
  query: z.string().min(10, 'Please enter a more detailed query.'),
});

export type SummarizeState = {
  summary?: string;
  error?: string;
  query?: string;
};

export async function getLogSummary(
  prevState: SummarizeState,
  formData: FormData
): Promise<SummarizeState> {
  const validatedFields = SummarizeSchema.safeParse({
    query: formData.get('query'),
  });

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.flatten().fieldErrors.query?.[0],
    };
  }

  try {
    const result = await summarizeAuditLogs({
      query: validatedFields.data.query,
      organisationId: 'org_1', // Using mock organizationId
    });

    return { summary: result.summary, query: validatedFields.data.query };
  } catch (error) {
    console.error(error);
    return {
      error: 'Failed to generate summary. Please try again.',
      query: validatedFields.data.query,
    };
  }
}

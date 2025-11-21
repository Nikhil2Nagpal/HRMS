'use client';

import { useActionState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { getLogSummary } from '../actions';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Lightbulb, Terminal } from 'lucide-react';

function SubmitButton() {
  // `useFormStatus` is not available in React 18.2, using a workaround.
  // When `experimental_useFormStatus` is stable, it should be used.
  // For now, we'll just show the default button state.
  return <Button type="submit">Generate Summary</Button>;
}

export function LogSummarizer() {
  const [state, formAction] = useActionState(getLogSummary, { summary: '', error: '' });

  return (
    <Card>
      <form action={formAction}>
        <CardHeader>
          <CardTitle>Audit Log Summary</CardTitle>
          <CardDescription>
            Use natural language to get a summary of notable actions from the
            audit logs.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid w-full items-center gap-4">
            <div className="flex flex-col space-y-1.5">
              <Textarea
                id="query"
                name="query"
                placeholder="e.g., 'Show me all login events from the last 24 hours' or 'Which employees were deleted this week?'"
                rows={3}
                required
              />
              {state.error && (
                <p className="text-sm text-destructive">{state.error}</p>
              )}
            </div>
          </div>
        </CardContent>
        <CardFooter className="flex justify-end">
          <SubmitButton />
        </CardFooter>
      </form>

      {state.summary && (
        <CardContent>
          <Alert>
            <Lightbulb className="h-4 w-4" />
            <AlertTitle>Summary for: &quot;{state.query}&quot;</AlertTitle>
            <AlertDescription className="prose prose-sm dark:prose-invert">
              {state.summary}
            </AlertDescription>
          </Alert>
        </CardContent>
      )}
    </Card>
  );
}

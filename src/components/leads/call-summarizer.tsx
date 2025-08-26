'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { summarizeCallTranscript, type SummarizeCallTranscriptOutput } from '@/ai/flows/summarize-call-transcript';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Textarea } from '@/components/ui/textarea';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Wand2, Loader2, ListTodo, Smile, Frown, Meh } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const formSchema = z.object({
  transcript: z.string().min(50, 'Transcript must be at least 50 characters long.'),
});

type FormData = z.infer<typeof formSchema>;

const SentimentIcon = ({ sentiment }: { sentiment: string }) => {
    const lowerSentiment = sentiment.toLowerCase();
    if (lowerSentiment.includes('positive')) return <Smile className="h-5 w-5 text-green-500" />;
    if (lowerSentiment.includes('negative')) return <Frown className="h-5 w-5 text-red-500" />;
    return <Meh className="h-5 w-5 text-yellow-500" />;
}

export default function CallSummarizer({ initialTranscript = '' }: { initialTranscript?: string }) {
  const [summary, setSummary] = useState<SummarizeCallTranscriptOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormData>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      transcript: initialTranscript,
    },
  });

  const onSubmit = async (data: FormData) => {
    setIsLoading(true);
    setSummary(null);
    try {
      const result = await summarizeCallTranscript(data);
      setSummary(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Summarizing',
        description: 'Could not summarize the transcript. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wand2 className="h-5 w-5" />
          AI Call Summarizer
        </CardTitle>
        <CardDescription>Paste a call transcript to generate a summary and action items.</CardDescription>
      </CardHeader>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          <CardContent>
            <FormField
              control={form.control}
              name="transcript"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Call Transcript</FormLabel>
                  <FormControl>
                    <Textarea placeholder="Paste transcript here..." className="min-h-[150px]" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </CardContent>
          <CardFooter>
            <Button type="submit" disabled={isLoading}>
              {isLoading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Summarizing...
                </>
              ) : (
                'Summarize'
              )}
            </Button>
          </CardFooter>
        </form>
      </Form>
      {summary && (
        <CardContent className="space-y-4">
            <Alert>
                <SentimentIcon sentiment={summary.sentiment} />
                <AlertTitle>Overall Sentiment: {summary.sentiment}</AlertTitle>
            </Alert>
            <Alert>
                <Wand2 className="h-4 w-4" />
                <AlertTitle>Summary</AlertTitle>
                <AlertDescription>{summary.summary}</AlertDescription>
            </Alert>
            <Alert>
                <ListTodo className="h-4 w-4" />
                <AlertTitle>Action Items</AlertTitle>
                <AlertDescription>
                    <ul className="list-disc pl-5 space-y-1">
                        {summary.actionItems.split('\n').filter(item => item.trim() !== '').map((item, index) => (
                            <li key={index}>{item.replace(/^- /, '')}</li>
                        ))}
                    </ul>
                </AlertDescription>
            </Alert>
        </CardContent>
      )}
    </Card>
  );
}

'use client';

import { useState } from 'react';
import { generateFollowUpReminders, type GenerateFollowUpRemindersOutput } from '@/ai/flows/generate-follow-up-reminders';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { BellRing, Loader2, CheckCircle, XCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

export default function ReminderGenerator({ transcriptOrSummary }: { transcriptOrSummary: string }) {
  const [reminders, setReminders] = useState<GenerateFollowUpRemindersOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleGenerate = async () => {
    setIsLoading(true);
    setReminders(null);
    try {
      const result = await generateFollowUpReminders({ transcriptOrSummary });
      setReminders(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Error Generating Reminders',
        description: 'Could not generate reminders. Please try again.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <BellRing className="h-5 w-5" />
          AI Reminder Generator
        </CardTitle>
        <CardDescription>Generate follow-up reminders based on the call transcript or summary.</CardDescription>
      </CardHeader>
      <CardContent>
        {reminders ? (
          <div className="space-y-4">
            {reminders.reminders.length > 0 ? (
                <>
                <Alert>
                    <CheckCircle className="h-4 w-4" />
                    <AlertTitle>Generated Reminders</AlertTitle>
                </Alert>
                {reminders.reminders.map((reminder, index) => (
                    <Card key={index} className="p-4">
                        <p className="font-medium">{reminder.content}</p>
                        <p className="text-sm text-muted-foreground">Frequency: <span className="font-semibold">{reminder.frequency}</span></p>
                        <Button size="sm" className="mt-2">Set Reminder</Button>
                    </Card>
                ))}
                </>
            ) : (
                <Alert>
                    <XCircle className="h-4 w-4" />
                    <AlertTitle>No Reminders Needed</AlertTitle>
                    <AlertDescription>The AI determined that no follow-up reminders are necessary based on the provided text.</AlertDescription>
                </Alert>
            )}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">Click the button to generate reminders.</p>
        )}
      </CardContent>
      <CardFooter>
        <Button onClick={handleGenerate} disabled={isLoading || !transcriptOrSummary}>
          {isLoading ? (
            <>
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
              Generating...
            </>
          ) : (
            'Generate Reminders'
          )}
        </Button>
      </CardFooter>
    </Card>
  );
}

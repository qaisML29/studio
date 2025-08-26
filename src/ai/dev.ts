import { config } from 'dotenv';
config();

import '@/ai/flows/summarize-call-transcript.ts';
import '@/ai/flows/generate-follow-up-reminders.ts';
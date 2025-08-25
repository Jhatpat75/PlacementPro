import { config } from 'dotenv';
config();

import '@/ai/flows/candidate-skill-evaluator.ts';
import '@/ai/flows/job-candidate-matcher.ts';
import '@/ai/flows/job-description-generator.ts';
import '@/ai/flows/job-skills-extractor.ts';
import '@/ai/flows/job-application-chatbot.ts';
import '@/ai/flows/application-summarizer.ts';
import '@/ai/flows/personalized-broadcast.ts';
import '@/ai/flows/candidate-skill-analyzer.ts';
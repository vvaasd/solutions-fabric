import type { z } from 'astro/zod';
import type { feedbackFormSchema } from './feedbackForm.module.validation';

export type FeedbackFormData = z.infer<typeof feedbackFormSchema>;

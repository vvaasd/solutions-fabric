import { z } from 'astro/zod';

export const feedbackFormSchema = z
  .object({
    name: z.string().min(1, 'Заполните поле'),
    email: z.string(),
    phone: z.string(),
    policy: z.literal(true, {
      errorMap: () => ({ message: 'Необходимо согласие' }),
    }),
    repoLink: z.string().optional(),
    service: z.string().optional(),
    message: z.string().optional(),
  })
  .refine((data) => data.email.length > 0 || data.phone.length > 0, {
    message: 'Укажите хотя бы один способ связи (email или телефон)',
    path: ['email'],
  });

import {z} from 'zod';

export const categoryFormSchema = z.object({
  name: z.string().trim().min(1, 'Enter a category name.'),
});

export type CategoryFormValues = z.input<typeof categoryFormSchema>;

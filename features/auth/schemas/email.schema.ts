import {z} from 'zod';

export const emailSchema = z
  .string()
  .trim()
  .toLowerCase()
  .max(100)
  .pipe(
    z.email({
      message: 'Invalid email address',
    })
  );

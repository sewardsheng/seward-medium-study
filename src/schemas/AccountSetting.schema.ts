import * as z from 'zod';

export const profileUpdateSchema = z.object({
    name: z
        .string()
        .trim()
        .min(2, 'Username must be at least 2 characters long'),
});

export type ProfileUpdateSchema = z.infer<typeof profileUpdateSchema>;

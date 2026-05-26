import * as z from 'zod';
export const emailVerifySchema = z.object({
    code: z
        .string()
        .trim()
        .regex(/^\d{6}$/, 'Code must be 6 digits'),
});

export type EmailVerify = z.infer<typeof emailVerifySchema>;

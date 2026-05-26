import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { EmailVerify } from '@/schemas/emailVerify.schema';

import { authClient } from '@/utils/neon';
import { getUserProfile } from '@/utils/userHelper';

export function useVerifyEmailCode() {
    const { mutate: verifyEmailCode, isPending: isVerifying } = useMutation({
        mutationFn: async ({ code }: EmailVerify) => {
            const user = await getUserProfile();
            if (!user) {
                throw new Error('User not found');
            }

            const { data, error } = await authClient.emailOtp.verifyEmail({
                email: user.email,
                otp: code,
            });
            if (error) {
                throw error;
            }

            return data;
        },
        mutationKey: ['verify-email'],

        onSuccess: () => {
            toast.success('Email verified successfully');
        },

        onError: (error) => {
            toast.error(error.message || 'Error while verifying email');
        },
    });

    return {
        verifyEmailCode,
        isVerifying,
    };
}

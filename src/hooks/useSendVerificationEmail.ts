import { useMutation } from '@tanstack/react-query';
import { useEffect } from 'react';
import { toast } from 'sonner';

import { authClient } from '@/utils/neon';
import { getUserProfile } from '@/utils/userHelper';

export function useSendVerificationEmail(
    setResendTimer: (resendTimer: number) => void,
) {
    const { isPending, mutate: sendVerificationEmail } = useMutation({
        mutationKey: ['send-verification-code'],
        mutationFn: async () => {
            const user = await getUserProfile();
            if (!user) {
                throw new Error('User not found');
            }

            const { error } = await authClient.sendVerificationEmail({
                email: user.email,
                callbackURL: window.location.origin + '/',
            });

            if (error) {
                throw error;
            }
        },

        onSuccess: () => {
            toast.success('Verification Email Sent');
            setResendTimer(60);
        },

        onError: () => {
            toast.error('Error while sending verification email');
        },
    });

    useEffect(() => {
        sendVerificationEmail();
    }, []);

    return {
        isPending,
        sendVerificationEmail,
    };
}

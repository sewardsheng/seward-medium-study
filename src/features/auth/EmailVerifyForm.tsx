import {
    RedirectToSignIn,
    SignedIn,
    SignedOut,
} from '@neondatabase/neon-js/auth/react';
import { useForm } from '@tanstack/react-form';
import { useNavigate } from '@tanstack/react-router';

import RequireNotVerifyEmail from '@/features/auth/RequireNotVerifyEmail';
import { useResendCountDown } from '@/hooks/useResendCountDown';
import { useSendVerificationEmail } from '@/hooks/useSendVerificationEmail';
import { useVerifyEmailCode } from '@/hooks/useVerifyEmailCode';
import { emailVerifySchema } from '@/schemas/emailVerify.schema';
import { FieldInfo } from '@/ui/FieldInfo';

function EmailVerifyForm() {
    const navigate = useNavigate();

    const { resendTimer, setResendTimer } = useResendCountDown();

    const { sendVerificationEmail, isPending: isSending } =
        useSendVerificationEmail(setResendTimer);

    const { verifyEmailCode, isVerifying } = useVerifyEmailCode();

    const form = useForm({
        defaultValues: {
            code: '',
        },
        onSubmit: ({ value: { code } }) => {
            verifyEmailCode(
                { code },
                {
                    onSuccess: (data) => {
                        if (data.user) {
                            navigate({ to: '/' });
                        } else {
                            navigate({
                                to: '/auth/$pathname',
                                params: { pathname: 'sign-in' },
                            });
                        }
                    },
                },
            );
        },
        validators: {
            onBlur: emailVerifySchema,
        },
    });

    return (
        <>
            <SignedIn>
                <RequireNotVerifyEmail>
                    <form
                        className="flex min-h-screen items-center justify-center"
                        onSubmit={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            form.handleSubmit();
                        }}
                    >
                        <fieldset className="fieldset w-xs rounded-box border border-base-300 bg-base-200 p-4">
                            <h2 className="mb-4 text-center text-4xl">
                                Email Verification
                            </h2>

                            <form.Field
                                name="code"
                                children={(field) => (
                                    <>
                                        <label className="label">
                                            Verification Code
                                        </label>
                                        <input
                                            type="text"
                                            inputMode="numeric"
                                            className="input"
                                            placeholder="Your Code"
                                            maxLength={6}
                                            id="field.name"
                                            name="field.name"
                                            value={field.state.value}
                                            onChange={(e) =>
                                                field.handleChange(
                                                    e.target.value,
                                                )
                                            }
                                            onBlur={field.handleBlur}
                                        />

                                        <FieldInfo field={field} />
                                    </>
                                )}
                            />

                            <button
                                type="submit"
                                className="btn mt-4 btn-primary"
                                disabled={isVerifying}
                            >
                                Verify
                            </button>
                            <button
                                type="submit"
                                className="btn mt-4 btn-secondary"
                                onClick={() => {
                                    sendVerificationEmail();
                                    setResendTimer(60);
                                }}
                                disabled={isSending || resendTimer > 0}
                            >
                                Resend Verification Email
                                {resendTimer > 0 && (
                                    <span>({resendTimer})</span>
                                )}
                            </button>
                        </fieldset>
                    </form>
                </RequireNotVerifyEmail>
            </SignedIn>
            <SignedOut>
                <RedirectToSignIn />
            </SignedOut>
        </>
    );
}

export default EmailVerifyForm;

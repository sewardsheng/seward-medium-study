import {
    SignedIn,
    RedirectToSignIn,
    SignedOut,
} from '@neondatabase/neon-js/auth/react';

const RequireLogin = ({ children }: { children: React.ReactNode }) => {
    return (
        <>
            <SignedIn>{children}</SignedIn>

            <SignedOut>
                <RedirectToSignIn />
            </SignedOut>
        </>
    );
};

export default RequireLogin;

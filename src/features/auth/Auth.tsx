import { AuthView, SignedIn } from '@neondatabase/neon-js/auth/react';

import RedirectToHome from '@/features/auth/RedirectToHome';
import { Route as IndexRoute } from '@/routes/_app/index';
import { Route } from '@/routes/auth.$pathname';

const Auth = () => {
    const { pathname } = Route.useParams();
    return (
        <>
            <div
                style={{
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    minHeight: '100vh',
                }}
                className="auth-page"
            >
                <AuthView
                    className="auth-page"
                    pathname={pathname}
                    redirectTo={
                        pathname === 'sign-out' ? IndexRoute.to : undefined
                    }
                />
            </div>

            <SignedIn>
                <RedirectToHome />
            </SignedIn>
        </>
    );
};

export default Auth;

import { createFileRoute, Outlet } from '@tanstack/react-router';

import RequireLogin from '@/features/auth/RequireLogin';
import RequireVerifyEmail from '@/features/auth/RequireVerifyEmail';

export const Route = createFileRoute('/_app/_protected')({
    component: RouteComponent,
});

function RouteComponent() {
    return (
        <RequireLogin>
            <RequireVerifyEmail>
                <Outlet />
            </RequireVerifyEmail>
        </RequireLogin>
    );
}

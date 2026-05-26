import { createFileRoute, Outlet } from '@tanstack/react-router';
import { useSetAtom } from 'jotai';
import { useEffect } from 'react';

import { userAtom } from '@/atoms/user';
import RootLayout from '@/features/layout/RootLayout';
import { useUserProfile } from '@/hooks/useUserProfile';

export const Route = createFileRoute('/_app')({
    component: RouteComponent,
});

function RouteComponent() {
    const setUser = useSetAtom(userAtom);

    const { user } = useUserProfile();

    useEffect(() => {
        if (user) {
            setUser(user);
        }
    }, [user]);
    return (
        <RootLayout>
            <Outlet />
        </RootLayout>
    );
}

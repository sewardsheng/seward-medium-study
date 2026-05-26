// import { MantineProvider } from '@mantine/core';
import { NeonAuthUIProvider } from '@neondatabase/neon-js/auth/react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { createRootRoute, Outlet } from '@tanstack/react-router';
// import { TanStackRouterDevtools } from '@tanstack/react-router-devtools';
// import { DevTools } from 'jotai-devtools';
import { Toaster } from 'sonner';

import { authClient } from '@/utils/neon';
// import 'jotai-devtools/styles.css';

const queryClient = new QueryClient();

const RootLayoutComponent = () => (
    <NeonAuthUIProvider authClient={authClient} emailOTP>
        <QueryClientProvider client={queryClient}>
            <Outlet />
            <Toaster />
            {/* <TanStackRouterDevtools />
            <MantineProvider>
                <DevTools position="bottom-right" />
            </MantineProvider>
            <ReactQueryDevtools initialIsOpen={false} /> */}
        </QueryClientProvider>
    </NeonAuthUIProvider>
);

export const Route = createRootRoute({ component: RootLayoutComponent });

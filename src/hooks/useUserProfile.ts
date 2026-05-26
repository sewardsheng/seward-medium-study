import { useQuery } from '@tanstack/react-query';

import { getUserProfile } from '@/utils/userHelper';

export function useUserProfile() {
    const { data: user, isLoading } = useQuery({
        queryKey: ['user-profile'],
        queryFn: async () => {
            const user = await getUserProfile();

            if (!user) {
                throw new Error('User not found');
            }

            return user;
        },
    });

    return {
        user,
        isLoading,
    };
}

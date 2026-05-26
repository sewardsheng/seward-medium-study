import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';

import type { ProfileUpdateSchema } from '@/schemas/AccountSetting.schema';
import type { User } from '@/types/User';

import { useUploadAvatar } from '@/hooks/useUploadAvatar';

import { authClient } from '../utils/neon';

export function useUserUpdate(user: User, currentAvatarFile: File | null) {
    const queryClient = useQueryClient();

    const { uploadAvatar, isUploading } = useUploadAvatar(currentAvatarFile);

    const { isPending: isUpdating, mutate: handleUpdate } = useMutation({
        mutationFn: async ({ name }: ProfileUpdateSchema) => {
            let newName = '';
            let newAvatarURL = '';

            if (!name.length) throw new Error('Name is required');
            if (name !== user.name) newName = name;
            if (!newName && !currentAvatarFile)
                throw new Error('nothing to update');

            if (currentAvatarFile) {
                const uploadedAvatar = await uploadAvatar();

                newAvatarURL = `${import.meta.env.VITE_SUPABASE_PROJECT_URL}/storage/v1/object/public/${uploadedAvatar.fullPath}`;
            }

            const { data, error } = await authClient.updateUser({
                ...(newName && { name: newName }),
                ...(newAvatarURL && { image: newAvatarURL }),
            });
            if (error) throw error;

            return data;
        },

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ['user-profile'],
            });

            toast.success('Profile updated successfully!');
        },

        onError: (error) => {
            toast.error(error.message);
        },
    });

    return {
        isUpdating,
        handleUpdate,
        isUploading,
    };
}

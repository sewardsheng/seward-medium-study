import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { supabase } from '@/utils/supabase';

export function useUploadAvatar(currentAvatarFile: File | null) {
    const { mutateAsync: uploadAvatar, isPending: isUploading } = useMutation({
        mutationFn: async () => {
            if (!currentAvatarFile) {
                throw new Error('No file selected');
            }
            const { data, error } = await supabase.storage
                .from('seward-notion')
                .upload(
                    `${Date.now()}-${currentAvatarFile.name}`,
                    currentAvatarFile,
                );

            if (error) {
                throw error;
            }

            return data;
        },
        onError: (error) => {
            toast.error(error.message || 'error with upload avatar file');
        },
        onSuccess: () => {
            toast.success('Avatar uploaded successfully!');
        },
    });

    return {
        uploadAvatar,
        isUploading,
    };
}

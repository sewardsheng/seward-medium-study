import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';

import { deleteArticleById as deleteArticleByIdApi } from '@/services/apiArticle';

export function useDeleteArticle() {
    const { mutate: deleteArticleById, isPending: isDeleting } = useMutation({
        mutationKey: ['delete-article'],
        mutationFn: async ({ articleId }: { articleId: number }) =>
            await deleteArticleByIdApi(articleId),
        onSuccess: () => {
            // 刷新文章列表或其他相关操作
            toast.success('删除成功');
        },
    });

    return {
        deleteArticleById,
        isDeleting,
    };
}

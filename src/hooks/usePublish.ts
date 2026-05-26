import type { BlockNoteEditor } from '@blocknote/core';

import { useMutation } from '@tanstack/react-query';
import { useAtomValue } from 'jotai';
import { toast } from 'sonner';

import { userAtom } from '@/atoms/user';
import { insertArticle } from '@/services/apiArticle';
import { buildArticleInsert } from '@/utils/editorHelper';

export function usePublish(editor: BlockNoteEditor) {
    const user = useAtomValue(userAtom);

    const { mutate: publishArticle, isPending: isPublishing } = useMutation({
        mutationKey: ['article-publish'],
        mutationFn: async (_value: any) => {
            if (!user) throw new Error('请先登录后发布');

            const insertArticleData = buildArticleInsert(editor, user?.id);

            await insertArticle(insertArticleData);
        },
        onSuccess: () => {
            toast.success('发布成功');
        },
        onError: (err) => {
            toast.error(err.message);
        },
    });

    return {
        publishArticle,
        isPublishing,
    };
}

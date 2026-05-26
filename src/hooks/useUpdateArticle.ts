import type { BlockNoteEditor } from '@blocknote/core';

import { useMutation } from '@tanstack/react-query';
import { useAtom } from 'jotai';
import { toast } from 'sonner';

import type { Article } from '@/types/Article';

import { editUpdateSignalAtom } from '@/atoms/editor';
import { updateArticleById } from '@/services/apiArticle';
import { buildArticleInsert } from '@/utils/editorHelper';

export function useUpdateArticle() {
    const [editUpdateSignal, setEditUpdateSignal] =
        useAtom(editUpdateSignalAtom);

    const { mutate: updateArticle, isPending: isUpdating } = useMutation({
        mutationKey: ['update-article'],
        mutationFn: async ({
            article,
            editor,
        }: {
            article: Article;
            editor: BlockNoteEditor;
        }) => {
            if (!article) {
                throw new Error('Article not found');
            }

            const insertArticleData = buildArticleInsert(
                editor,
                article.author_id,
            );

            await updateArticleById(article.id, {
                title: insertArticleData.title,
                content: insertArticleData.content,
                updated_at: new Date().toISOString(),
            });
            setEditUpdateSignal(0);
        },

        onSuccess: () => {
            toast.success('Article updated successfully!');
        },

        onError: (error) => {
            toast.error(error.message || 'Error while updating article');
        },
    });

    return {
        updateArticle,
        isUpdating,
        editUpdateSignal,
    };
}

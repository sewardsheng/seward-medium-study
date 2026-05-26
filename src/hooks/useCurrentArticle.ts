import type { BlockNoteEditor } from '@blocknote/core';

import { useQuery } from '@tanstack/react-query';

import { getArticleById } from '@/services/apiArticle';

export function useCurrentArticle(articleId: string, editor: BlockNoteEditor) {
    const {
        data: articleDisplay,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ['article', articleId],
        queryFn: async () => {
            const articleDisplay = await getArticleById(Number(articleId));

            if (articleDisplay) {
                const headingBlock = {
                    type: 'heading',
                    content: articleDisplay.title,
                    level: 1,
                };
                const contentBlocks = JSON.parse(articleDisplay.content);

                editor.replaceBlocks(editor.document, [
                    headingBlock,
                    ...contentBlocks,
                ]);
            }

            return articleDisplay;
        },
    });

    return {
        articleDisplay,
        isLoading,
        isError,
        error,
    };
}

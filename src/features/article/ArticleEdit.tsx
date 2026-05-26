import { useCreateBlockNote } from '@blocknote/react';
import { useBlocker, useNavigate } from '@tanstack/react-router';
import { useEffect, useRef } from 'react';

import AppEditor from '@/features/article/AppEditor';
import { useCurrentArticle } from '@/hooks/useCurrentArticle';
import { useUpdateArticle } from '@/hooks/useUpdateArticle';
import { Route as ArticleEditRoute } from '@/routes/_app/_protected/articles.edit.$articleId';
import Loading from '@/ui/Loading';
import { buildArticleInsert, isEditorEmpty } from '@/utils/editorHelper';

const ArticleEdit = () => {
    const editor = useCreateBlockNote();
    const { articleId } = ArticleEditRoute.useParams();
    const navigate = useNavigate();
    //编辑器初始状态
    const initialArticle = useRef<String | null>(null);
    const isDirty = useRef(false);

    const { articleDisplay, isLoading } = useCurrentArticle(articleId, editor);

    const { updateArticle, isUpdating, editUpdateSignal } = useUpdateArticle();

    function handleEditorChange() {
        if (!articleDisplay || !initialArticle.current) return;

        const current = buildArticleInsert(editor, articleDisplay.author_id);
        const currentArticle = JSON.stringify({
            title: current.title,
            content: current.content,
        });

        if (currentArticle !== initialArticle.current) {
            isDirty.current = true;
        }
    }

    useEffect(() => {
        if (
            !isLoading &&
            editUpdateSignal &&
            articleDisplay &&
            !isEditorEmpty(editor.document)
        ) {
            updateArticle(
                {
                    article: articleDisplay,
                    editor,
                },
                {
                    onSuccess: () => {
                        isDirty.current = false;
                        navigate({
                            to: `/articles/$articleId`,
                            params: { articleId },
                        });
                    },
                },
            );
        }
    }, [editUpdateSignal]);

    useEffect(() => {
        if (!isLoading && articleDisplay) {
            initialArticle.current = JSON.stringify({
                title: articleDisplay.title,
                content: articleDisplay.content,
            });
        }

        isDirty.current = false;
    }, [isLoading, articleDisplay]);

    useBlocker({
        shouldBlockFn: () => {
            if (!isDirty.current) return false;

            const shouldBlock = !window.confirm('你确定要离开当前页面吗？');

            return shouldBlock;
        },
    });

    if (isLoading && isUpdating) return <Loading />;

    return (
        <>
            <AppEditor editor={editor} onChange={handleEditorChange} />
        </>
    );
};

export default ArticleEdit;

import { useBlocker } from '@tanstack/react-router';
import { useAtom, useAtomValue } from 'jotai';
import { useEffect } from 'react';

import { editorPublishSignalAtom } from '@/atoms/editor';
import { userAtom } from '@/atoms/user';
import AppEditor from '@/features/article/AppEditor';
import { useDraft } from '@/hooks/useDraft';
import { useEditor } from '@/hooks/useEditor';
import { usePublish } from '@/hooks/usePublish';
import { isEditorEmpty } from '@/utils/editorHelper';

const ArticleEditor = () => {
    const { draft, setDraft, debounceSetDraft } = useDraft();
    const { editor, handleEditorChange, resetEditor } = useEditor(
        draft,
        setDraft,
        debounceSetDraft,
    );
    const [editorPublishSignal, setEditorPublishSignal] = useAtom(
        editorPublishSignalAtom,
    );
    const user = useAtomValue(userAtom);

    const { publishArticle } = usePublish(editor);

    useEffect(() => {
        if (user && editorPublishSignal && !isEditorEmpty(editor.document)) {
            publishArticle(
                {},
                {
                    onSuccess: () => {
                        resetEditor();
                        setEditorPublishSignal(0);
                    },
                },
            );
            // 发布之后要清空
        }
    }, [editorPublishSignal]);

    useBlocker({
        shouldBlockFn: () => {
            const shouldBlock = !window.confirm('你确定要离开吗？');

            return shouldBlock;
        },
    });

    return <AppEditor onChange={handleEditorChange} editor={editor} />;
};

export default ArticleEditor;

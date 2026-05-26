import type { PartialBlock } from '@blocknote/core';
import type { DebouncedFunction } from 'es-toolkit';

import { en } from '@blocknote/core/locales';
import { useCreateBlockNote } from '@blocknote/react';
import { useAtom, useSetAtom } from 'jotai';
import { useEffect } from 'react';

import { editorEmptySignalAtom, isEditorEmptyAtom } from '@/atoms/editor';
import { EDITOR_DEFAULT } from '@/const/editor';
import { isEditorEmpty } from '@/utils/editorHelper';

export function useEditor(
    draft: PartialBlock[] | undefined,
    setDraft: (draft: PartialBlock[]) => void,
    debounceSetDraft: DebouncedFunction<(document: any) => void>,
) {
    let isRestoring = false;
    const setIsEditorEmpty = useSetAtom(isEditorEmptyAtom);
    const [editorEmptySignal, setEditorEmptySignal] = useAtom(
        editorEmptySignalAtom,
    );
    const locale = en;
    const editor = useCreateBlockNote({
        autofocus: true,
        initialContent: draft,
        dictionary: {
            ...locale,
            placeholders: {
                ...locale.placeholders,
                default: 'tell me your story',
                heading: 'Your Title of Story',
            },
        },
    });

    function resetEditor() {
        setDraft(EDITOR_DEFAULT);
        setIsEditorEmpty(true);
        debounceSetDraft.cancel();
        editor.replaceBlocks(editor.document, EDITOR_DEFAULT);
    }

    function handleEditorChange(changedEditor: typeof editor) {
        if (isRestoring) {
            isRestoring = false;
            return;
        }
        if (isEditorEmpty(changedEditor.document)) {
            isRestoring = true;
            setDraft(EDITOR_DEFAULT);
            setIsEditorEmpty(true);
            debounceSetDraft.cancel();

            //TODO: FIX if editor is empty, set blank heading
            editor.replaceBlocks(changedEditor.document, EDITOR_DEFAULT);

            return;
        }
        debounceSetDraft(changedEditor.document);
    }

    // init isEditorEmpty state,clean on unmount
    useEffect(() => {
        if (!isEditorEmpty(editor.document)) {
            setIsEditorEmpty(false);
            return;
        }
        return () => {
            debounceSetDraft.flush();
            debounceSetDraft.cancel();
        };
    }, []);

    // reset editor when editorEmptySignal changed
    useEffect(() => {
        if (editorEmptySignal) {
            resetEditor();
            setEditorEmptySignal(0);
        }
    }, [editorEmptySignal]);
    return {
        resetEditor,
        editor,
        handleEditorChange,
    };
}

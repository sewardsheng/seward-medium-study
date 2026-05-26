import type { PartialBlock } from '@blocknote/core';

import { debounce } from 'es-toolkit';
import { useSetAtom } from 'jotai';
import { useLocalStorage } from 'react-use';

import { isEditorEmptyAtom } from '@/atoms/editor';
import { EDITOR_DEFAULT } from '@/const/editor';
import { isEditorEmpty } from '@/utils/editorHelper';

const DRAFT_KEY = 'draft';
export function useDraft() {
    const setIsEditorEmpty = useSetAtom(isEditorEmptyAtom);

    const [draft, setDraft] = useLocalStorage<PartialBlock[]>(
        DRAFT_KEY,
        EDITOR_DEFAULT,
    );
    const debounceSetDraft = debounce((document) => {
        if (isEditorEmpty(document)) {
            setDraft(EDITOR_DEFAULT);
            setIsEditorEmpty(true);
            return;
        }

        setIsEditorEmpty(false);
        setDraft(document);
    }, 500);
    return {
        draft,
        setDraft,
        debounceSetDraft,
    };
}

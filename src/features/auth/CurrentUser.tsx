import { useAtomValue } from 'jotai';

import type { ArticleDisplay } from '@/types/Article';

import { userAtom } from '@/atoms/user';

function CurrentUser({
    articleDisplay,
    children,
}: {
    articleDisplay: ArticleDisplay;
    children: React.ReactNode;
}) {
    const user = useAtomValue(userAtom);

    if (!user || user.id !== articleDisplay?.author_id) return null;

    return children;
}
export default CurrentUser;

import { createFileRoute } from '@tanstack/react-router';

import ArticleEdit from '@/features/article/ArticleEdit';

export const Route = createFileRoute(
    '/_app/_protected/articles/edit/$articleId',
)({
    component: ArticleEdit,
});

import { useQuery } from '@tanstack/react-query';

import ArticleListItem from '@/features/article/ArticleListItem';
import { getAllArticles } from '@/services/apiArticle';
import Loading from '@/ui/Loading';

const ArticleList = () => {
    const {
        data: articleDisplays,
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ['article-list'],
        queryFn: getAllArticles,
    });
    if (isLoading) {
        return <Loading />;
    }
    if (isError) {
        return (
            <main className="content-layout-h flex items-center justify-center">
                <div className="text-4xl text-error">
                    {error.message || 'Error while fetching articles'}
                </div>
            </main>
        );
    }
    if (!articleDisplays || articleDisplays.length === 0) {
        return <div>No articles found</div>;
    }

    return (
        <ul className="list rounded-box bg-base-100 shadow-md">
            {articleDisplays.map((articleDisplay) => (
                <ArticleListItem
                    key={articleDisplay.id}
                    articleDisplay={articleDisplay}
                />
            ))}
        </ul>
    );
};

export default ArticleList;

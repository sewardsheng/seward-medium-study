import { useCreateBlockNote } from '@blocknote/react';
import { SignedIn } from '@neondatabase/neon-js/auth/react';
import {
    BookmarkIcon,
    PencilCircleIcon,
    ThumbsUpIcon,
    TrashIcon,
} from '@phosphor-icons/react';
import { Link, useNavigate } from '@tanstack/react-router';

import AppEditor from '@/features/article/AppEditor';
import CurrentUser from '@/features/auth/CurrentUser';
import { useCurrentArticle } from '@/hooks/useCurrentArticle';
import { useDeleteArticle } from '@/hooks/useDeleteArticle';
import { Route as ArticleRoute } from '@/routes/_app/articles.$articleId';
import Avatar from '@/ui/Avatar';
import Loading from '@/ui/Loading';
import { articleUpdateTime } from '@/utils/time';

const ArticleDisplay = () => {
    const editor = useCreateBlockNote();
    const { articleId } = ArticleRoute.useParams();

    const { articleDisplay, isLoading, isError, error } = useCurrentArticle(
        articleId,
        editor,
    );
    const { deleteArticleById, isDeleting } = useDeleteArticle();

    const navigate = useNavigate();

    if (isLoading) return <Loading />;
    if (!articleDisplay) return <div>Article not found</div>;

    if (isError)
        return (
            <main className="content-layout-h flex items-center justify-center">
                <div className="text-4xl text-error">
                    {error?.message || 'Error while fetching article'}
                </div>
            </main>
        );

    return (
        <>
            <h1 className="font-sarif my-10 text-center text-6xl">
                {articleDisplay.title}
            </h1>
            <div className="flex justify-center">
                <Avatar
                    avatarURL={articleDisplay.author.image ?? ''}
                    username={articleDisplay.author.name}
                    size="sm"
                />
                {/* 展示用户名 更新时间 */}
                <div className="items-center px-2">
                    <div className="text-3xl">{articleDisplay.author.name}</div>
                    <div className="text-sm opacity-50">
                        最近更新：
                        {articleUpdateTime.format(
                            new Date(articleDisplay.updated_at),
                        ) ?? Date.now()}
                    </div>
                </div>
            </div>
            <SignedIn>
                <div className="divider"></div>

                <div className="flex justify-center">
                    <ul className="menu menu-horizontal rounded-box">
                        <li>
                            <a className="tooltip mx-2" data-tip="点赞">
                                <ThumbsUpIcon size={24} weight="thin" />
                            </a>
                        </li>
                        <li>
                            <a className="tooltip mx-2" data-tip="收藏">
                                <BookmarkIcon size={24} weight="thin" />
                            </a>
                        </li>
                        {/* Edit */}
                        <CurrentUser articleDisplay={articleDisplay}>
                            <li>
                                <Link
                                    to="/articles/edit/$articleId"
                                    params={{ articleId }}
                                    className="tooltip mx-2"
                                    data-tip="编辑"
                                >
                                    <PencilCircleIcon size={24} weight="thin" />
                                </Link>
                            </li>
                        </CurrentUser>

                        {/* Delete */}
                        <CurrentUser articleDisplay={articleDisplay}>
                            <li>
                                <button
                                    className="tooltip mx-2 bg-red-800"
                                    data-tip="删除"
                                    disabled={isDeleting}
                                    onClick={() =>
                                        deleteArticleById(
                                            { articleId: Number(articleId) },
                                            {
                                                onSuccess: () => {
                                                    navigate({ to: '/' });
                                                },
                                            },
                                        )
                                    }
                                >
                                    <TrashIcon size={24} weight="thin" />
                                </button>
                            </li>
                        </CurrentUser>
                    </ul>
                </div>
                <div className="divider"></div>
            </SignedIn>
            <AppEditor editor={editor} editable={false} />
        </>
    );
};

export default ArticleDisplay;

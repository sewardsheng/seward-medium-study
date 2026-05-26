import { HeartStraightIcon } from '@phosphor-icons/react';
import { Link } from '@tanstack/react-router';

import type { ArticleDisplay } from '@/types/Article';

import Avatar from '@/ui/Avatar';
import { articleUpdateTime } from '@/utils/time';

const ArticleListItem = ({
    articleDisplay,
}: {
    articleDisplay: ArticleDisplay;
}) => {
    function getArticleBrief(content: string, maxLength: number = 60) {
        const blocks = JSON.parse(content);

        const extractText = (blockList: any[]): string => {
            return blockList
                .map((block: any) => {
                    let ownText = '';

                    if (Array.isArray(block.content)) {
                        ownText = block.content
                            .map((item: any) => {
                                if (item.type === 'text')
                                    return item.text ?? '';
                                if (
                                    item.type === 'link' &&
                                    Array.isArray(item.content)
                                ) {
                                    return item.content
                                        .map((child: any) => child.text ?? '')
                                        .join('');
                                }
                                return '';
                            })
                            .join('');
                    }

                    let childrenText = '';
                    if (Array.isArray(block.children)) {
                        childrenText = extractText(block.children);
                    }

                    return ownText + childrenText;
                })
                .join('');
        };

        let brief = extractText(blocks).replace(/\s+/g, ' ').trim();
        if (!brief) brief = 'no brief';

        return brief.length > maxLength
            ? brief.slice(0, maxLength).trim() + '...'
            : brief;
    }

    return (
        <Link
            to="/articles/$articleId"
            params={{ articleId: `${articleDisplay.id}` }}
        >
            <div className="flex items-center gap-4 px-4">
                <Avatar
                    avatarURL={articleDisplay.author.image ?? ''}
                    username={articleDisplay.author.name}
                    size="sm"
                    className="w-10"
                />
                {/* 展示用户名 更新时间 */}
                <div className="items-center px-2">
                    <div className="text-xl sm:text-3xl">
                        {articleDisplay.author.name}
                    </div>
                    <div className="text-sm opacity-50">
                        最近更新：
                        {articleUpdateTime.format(
                            new Date(articleDisplay.updated_at),
                        )}
                    </div>
                </div>
            </div>
            {/* 分割线 */}
            <li className="list-row h-30">
                <div>
                    <img
                        className="size-20 rounded-box"
                        src="https://img.daisyui.com/images/profile/demo/1@94.webp"
                    />
                </div>
                <div>
                    {/* 文章标题 */}
                    <div className="font-serif text-2xl font-bold sm:text-4xl">
                        {articleDisplay.title}
                    </div>
                    {/* 文章摘要 */}
                    <div className="text-xs font-semibold opacity-60 sm:text-2xl">
                        {getArticleBrief(articleDisplay.content)}
                    </div>
                </div>
                <button className="btn btn-square btn-ghost btn-secondary">
                    <div className="sm:tooltip" data-tip="点赞">
                        <HeartStraightIcon size={24} />
                    </div>
                </button>
            </li>
        </Link>
    );
};

export default ArticleListItem;

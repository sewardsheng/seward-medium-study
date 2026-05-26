import type {
    InsertArticle,
    UpdateArticle,
    ArticleWithAuthorProfile,
    ArticleDisplay,
} from '@/types/Article';

import { client } from '@/utils/neon';

const ARTICLE_TABLE_NAME = 'article';

export async function getAllArticles() {
    const { data, error } = await client
        .from('article_with_user_profile')
        .select('*');
    if (error) throw error;

    return data.map((item) => mapToArticleDisplay(item));
}

export async function getArticleById(articleId: number) {
    const { data, error } = await client
        .from('article_with_user_profile')
        .select('*')
        .eq('article_id', articleId)
        .single();
    if (error) throw new Error(error.message);

    return mapToArticleDisplay(data);
}

export async function insertArticle(insertArticle: InsertArticle) {
    const { data, error } = await client
        .from(ARTICLE_TABLE_NAME)
        .insert(insertArticle)
        .select('');

    if (error) throw new Error(error.message);

    return data;
}

export async function updateArticleById(
    articleId: number,
    updateArticle: UpdateArticle,
) {
    const { data, error } = await client
        .from(ARTICLE_TABLE_NAME)
        .update(updateArticle)
        .eq('id', articleId)
        .select();
    if (error) throw new Error(error.message);

    return data;
}

export async function deleteArticleById(articleId: number) {
    const { error } = await client
        .from(ARTICLE_TABLE_NAME)
        .delete()
        .eq('id', articleId);
    if (error) throw new Error(error.message);
}

function mapToArticleDisplay(row: ArticleWithAuthorProfile): ArticleDisplay {
    if (row.article_id == null) {
        throw new Error('Article ID is required');
    }
    if (row.title == null) {
        throw new Error('Article title is required');
    }
    if (row.content == null) {
        throw new Error('Article content is required');
    }
    if (row.author_id == null) {
        throw new Error('Author ID is required');
    }
    if (row.created_at == null) {
        throw new Error('Created at timestamp is required');
    }
    if (row.updated_at == null) {
        throw new Error('Updated at timestamp is required');
    }
    if (row.name == null) {
        throw new Error('Author name is required');
    }

    return {
        id: row.article_id,
        title: row.title,
        content: row.content,
        author_id: row.author_id,
        created_at: row.created_at,
        updated_at: row.updated_at,
        author: {
            name: row.name ?? 'Unknown Author',
            image: row.image,
        },
    };
}

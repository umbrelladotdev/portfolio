export type Post = {
  slug: string;
  title: string;
  date: string;
  summary: string;
  readingTime: string;
  published: boolean;
};

/**
 * Les notes techniques arrivent après la mise en ligne.
 * Source prévue : Sanity (`post`), brouillons puis publication.
 */
export const posts: Post[] = [];

export const publishedPosts = posts.filter((p) => p.published);

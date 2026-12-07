export type NewsFrontmatter = {
    title: string
    description: string
    date: string
    author?: string | string[]
    cover?: string
    images?: "top" | "bottom"
};

export type NewsPost = NewsFrontmatter & { slug: string; };

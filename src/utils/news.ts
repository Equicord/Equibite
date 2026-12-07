import { readdir, readFile } from "fs/promises";
import { getFrontmatter } from "next-mdx-remote-client/utils";
import path from "path";

import type { NewsFrontmatter, NewsPost } from "@/types";

const NEWS_DIR = path.join(process.cwd(), "content/news");

export async function getPostSource(slug: string) {
    return readFile(path.join(NEWS_DIR, `${slug}.mdx`), "utf8");
}

export async function getPosts(): Promise<NewsPost[]> {
    const files = (await readdir(NEWS_DIR)).filter(f => f.endsWith(".mdx") && !f.startsWith("_"));

    const posts = await Promise.all(
        files.map(async file => {
            const slug = file.slice(0, -4);
            const { frontmatter } = getFrontmatter<NewsFrontmatter>(await getPostSource(slug));
            return { ...frontmatter, slug };
        }),
    );

    return posts.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

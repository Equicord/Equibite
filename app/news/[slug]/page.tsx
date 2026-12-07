import { getPosts } from "@utils/news";
import Post from "@views/News/Post";
import type { Metadata } from "next";

export const dynamicParams = false;

export async function generateStaticParams() {
    return (await getPosts()).map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string; }>; }): Promise<Metadata> {
    const { slug } = await params;
    const post = (await getPosts()).find(p => p.slug === slug);
    if (!post) return {};

    const images = [post.cover ?? "/assets/opengraph.png"];

    return {
        title: post.title,
        description: post.description,
        openGraph: {
            type: "article",
            title: post.title,
            description: post.description,
            publishedTime: post.date,
            images,
        },
        twitter: {
            card: "summary_large_image",
            title: post.title,
            description: post.description,
            images,
        },
    };
}

export default async function NewsPostPage({ params }: { params: Promise<{ slug: string; }>; }) {
    return <Post slug={(await params).slug} />;
}

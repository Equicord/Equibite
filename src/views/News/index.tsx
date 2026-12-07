import PageBootstrap from "@components/PageBootstrap";
import { Newspaper } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import type { NewsPost } from "@/types";

export default function News({ posts }: { posts: NewsPost[]; }) {
    return (
        <PageBootstrap
            meta={{ title: "News" }}
            icon={<Newspaper />}
            fullWidth
            title="News"
            description="Announcements and updates from the Equicord team"
        >
            {posts.length === 0 ? (
                <p className="py-12 text-center text-lg font-bold text-neutral-400">No posts yet</p>
            ) : (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {posts.map(post => (
                        <Link
                            key={post.slug}
                            href={`/news/${post.slug}`}
                            className="flex flex-col overflow-hidden rounded-xl border border-neutral-800 bg-linear-to-br from-neutral-900 to-neutral-950 transition-transform active:scale-[.98]"
                        >
                            {post.cover && (
                                <Image
                                    src={post.cover}
                                    alt=""
                                    width={0}
                                    height={0}
                                    sizes="100vw"
                                    className="aspect-video w-full object-cover"
                                    unoptimized
                                />
                            )}
                            <div className="flex flex-col gap-2 p-6">
                                <span className="text-xs font-medium text-neutral-400">
                                    {new Date(post.date).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}
                                </span>
                                <h2 className="text-xl font-semibold">{post.title}</h2>
                                <p className="text-sm font-medium text-neutral-400">{post.description}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            )}
        </PageBootstrap>
    );
}

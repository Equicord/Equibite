import PageBootstrap from "@components/PageBootstrap";
import { getPostSource } from "@utils/news";
import classNames from "classnames";
import Image from "next/image";
import { evaluate, type MDXComponents } from "next-mdx-remote-client/rsc";

import type { NewsFrontmatter } from "@/types";

import Author from "./Author";

type MdNode = { type: string; url?: string; alt?: string | null; value?: string; children?: MdNode[]; };

function PostImage({ src, alt }: { src: string; alt: string; }) {
    return (
        <Image
            src={src}
            alt={alt}
            width={0}
            height={0}
            sizes="100vw"
            className="h-auto w-full rounded-xl"
            unoptimized
        />
    );
}

const components: MDXComponents = {
    h1: props => <h2 className="mt-4 text-3xl font-bold" {...props} />,
    h2: props => <h2 className="mt-4 text-2xl font-bold" {...props} />,
    h3: props => <h3 className="mt-2 text-xl font-semibold" {...props} />,
    p: props => <p className="leading-relaxed font-medium text-neutral-400" {...props} />,
    a: props => <a className="text-blue-400 underline hover:text-blue-300" {...props} />,
    ul: props => <ul className="list-disc space-y-1 pl-6 font-medium text-neutral-400" {...props} />,
    ol: props => <ol className="list-decimal space-y-1 pl-6 font-medium text-neutral-400" {...props} />,
    blockquote: props => <blockquote className="rounded-lg border border-neutral-800 bg-neutral-900/50 px-4 py-3" {...props} />,
    code: props => <code className="rounded bg-neutral-800 px-1.5 py-0.5 font-mono text-sm text-neutral-200" {...props} />,
    pre: props => <pre className="overflow-x-auto rounded-lg border border-neutral-800 bg-neutral-900 p-4 [&_code]:bg-transparent [&_code]:p-0" {...props} />,
    hr: () => <hr className="border-neutral-800" />,
    img: ({ src, alt }) => <PostImage src={String(src)} alt={alt ?? ""} />,
};

export default async function Post({ slug }: { slug: string; }) {
    const images: { src: string; alt: string; }[] = [];

    const { content, frontmatter, error } = await evaluate<NewsFrontmatter>({
        source: await getPostSource(slug),
        components,
        options: {
            parseFrontmatter: true,
            disableImports: true,
            mdxOptions: {
                remarkPlugins: [
                    () => (tree: MdNode, file: { data: Record<string, unknown>; }) => {
                        if (!(file.data.matter as NewsFrontmatter | undefined)?.images) return;

                        const collect = (node: MdNode) => {
                            node.children = node.children?.filter(child => {
                                if (child.type === "image") {
                                    images.push({ src: child.url!, alt: child.alt ?? "" });
                                    return false;
                                }

                                collect(child);
                                return child.type !== "paragraph" || child.children!.some(c => c.type !== "text" || c.value!.trim());
                            });
                        };

                        collect(tree);
                    },
                ],
            },
        },
    });

    if (error) throw error;

    const gallery = images.length > 0 && (
        <div className={classNames("gap-4 *:mb-4 *:break-inside-avoid", images.length > 1 && "sm:columns-2")}>
            {images.map(img => <PostImage key={img.src} {...img} />)}
        </div>
    );

    return (
        <PageBootstrap title={frontmatter.title} description={frontmatter.description}>
            <div className="flex items-center gap-4">
                {frontmatter.author && <Author ids={[frontmatter.author].flat()} />}
                <span className="text-sm font-medium text-neutral-400">
                    {new Date(frontmatter.date).toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}
                </span>
            </div>

            {frontmatter.cover && <PostImage src={frontmatter.cover} alt="" />}
            {frontmatter.images === "top" && gallery}
            <article className="flex flex-col gap-4">{content}</article>
            {frontmatter.images === "bottom" && gallery}
        </PageBootstrap>
    );
}
